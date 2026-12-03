-- Ekzekuto në Neon, në të njëjtën databazë/branch me DATABASE_URL.
-- Pranimi dhe ulja e vendeve ekzekutohen si një transaksion PostgreSQL.
CREATE OR REPLACE FUNCTION prano_kerkese(p_kerkesa_id BIGINT, p_shofer_id TEXT)
RETURNS TABLE(outcome TEXT, udhetim_id TEXT)
LANGUAGE plpgsql
AS $$
DECLARE
  v_trip_id TEXT;
  v_owner_id TEXT;
  v_vende INTEGER;
  v_status TEXT;
  v_udhetar_id TEXT;
BEGIN
  SELECT k.udhetim_id INTO v_trip_id
  FROM kerkesat k WHERE k.id = p_kerkesa_id;
  IF NOT FOUND THEN
    RETURN QUERY SELECT 'not_found'::TEXT, NULL::TEXT;
    RETURN;
  END IF;

  -- Ky bllokim serializon pranimin e kërkesave të udhëtimit dhe rezervon
  -- kapacitetin para se të ndryshohet statusi i kërkesës.
  SELECT u.shofer_id, u.vende INTO v_owner_id, v_vende
  FROM udhetimet u WHERE u.id = v_trip_id FOR UPDATE;
  IF NOT FOUND THEN
    RETURN QUERY SELECT 'not_found'::TEXT, NULL::TEXT;
    RETURN;
  END IF;
  IF v_owner_id IS DISTINCT FROM p_shofer_id THEN
    RETURN QUERY SELECT 'forbidden'::TEXT, v_trip_id;
    RETURN;
  END IF;

  SELECT k.status, k.udhetar_id INTO v_status, v_udhetar_id
  FROM kerkesat k WHERE k.id = p_kerkesa_id AND k.udhetim_id = v_trip_id
  FOR UPDATE;
  IF NOT FOUND THEN
    RETURN QUERY SELECT 'not_found'::TEXT, NULL::TEXT;
    RETURN;
  END IF;
  IF v_status = 'pranuar' THEN
    RETURN QUERY SELECT 'already_accepted'::TEXT, v_trip_id;
    RETURN;
  END IF;
  IF v_status <> 'ne_pritje' THEN
    RETURN QUERY SELECT 'not_pending'::TEXT, v_trip_id;
    RETURN;
  END IF;
  IF v_vende <= 0 THEN
    RETURN QUERY SELECT 'no_seats'::TEXT, v_trip_id;
    RETURN;
  END IF;

  UPDATE udhetimet SET vende = vende - 1 WHERE id = v_trip_id AND vende > 0;
  IF NOT FOUND THEN
    RETURN QUERY SELECT 'no_seats'::TEXT, v_trip_id;
    RETURN;
  END IF;
  UPDATE kerkesat SET status = 'pranuar', pergjigjur_me = NOW()
  WHERE id = p_kerkesa_id AND status = 'ne_pritje';
  IF NOT FOUND THEN
    -- Gabimi e anulon edhe uljen e vendeve sepse funksioni thirret në një
    -- deklaratë SQL të vetme brenda transaksionit të PostgreSQL.
    RAISE EXCEPTION 'Kërkesa ndryshoi gjatë pranimit';
  END IF;
  INSERT INTO njoftimet (kerkesa_id, udhetar_id, lloji)
  VALUES (p_kerkesa_id, v_udhetar_id, 'pranuar')
  ON CONFLICT (kerkesa_id, lloji) DO NOTHING;

  RETURN QUERY SELECT 'accepted'::TEXT, v_trip_id;
END;
$$;

-- Ekzekuto në të njëjtën databazë/branch Neon si DATABASE_URL.
CREATE TABLE IF NOT EXISTS njoftimet (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  kerkesa_id BIGINT NOT NULL REFERENCES kerkesat(id) ON DELETE CASCADE,
  udhetar_id TEXT NOT NULL,
  lloji TEXT NOT NULL CHECK (lloji IN ('pranuar')),
  krijuar_me TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  lexuar_me TIMESTAMPTZ,
  UNIQUE (kerkesa_id, lloji)
);
CREATE INDEX IF NOT EXISTS njoftimet_udhetar_idx ON njoftimet(udhetar_id, krijuar_me DESC);

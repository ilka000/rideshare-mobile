import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { neon } from '@neondatabase/serverless';
import { randomUUID } from 'node:crypto';

const databaseUrl = process.env.TEST_DATABASE_URL;
const sql = databaseUrl ? neon(databaseUrl) : null;
const fixtures = [];

async function prepare({ seats, owner = randomUUID(), otherDriver = randomUUID() }) {
  const tripId = `test-${randomUUID()}`;
  fixtures.push(tripId);
  await sql`
    INSERT INTO profilet (github_id, emri, roli)
    VALUES (${owner}, 'Shofer testues', 'shofer'), (${otherDriver}, 'Shofer tjetër testues', 'shofer')
    ON CONFLICT (github_id) DO NOTHING
  `;
  await sql`
    INSERT INTO udhetimet (id, nisja, destinacioni, ora, vendtakimi, vende, shofer_id)
    VALUES (${tripId}, 'Gjilan', 'AAB', '08:00', 'Stacioni', ${seats}, ${owner})
  `;
  return { tripId, owner, otherDriver };
}

async function addRequest(tripId) {
  const travelerId = randomUUID();
  await sql`INSERT INTO profilet (github_id, emri) VALUES (${travelerId}, 'Udhëtar testues') ON CONFLICT DO NOTHING`;
  const rows = await sql`
    INSERT INTO kerkesat (udhetim_id, udhetar_id)
    VALUES (${tripId}, ${travelerId}) RETURNING id
  `;
  return rows[0].id;
}

after(async () => {
  if (!sql) return;
  for (const tripId of fixtures) {
    await sql`DELETE FROM udhetimet WHERE id = ${tripId}`;
  }
});

test('pranimi i vlefshëm pranon kërkesën dhe konsumon një vend', { skip: !databaseUrl }, async () => {
  const { tripId, owner } = await prepare({ seats: 1 });
  const requestId = await addRequest(tripId);

  const result = await sql`SELECT * FROM prano_kerkese(${requestId}::BIGINT, ${owner})`;
  const state = await sql`SELECT vende FROM udhetimet WHERE id = ${tripId}`;
  const request = await sql`SELECT status FROM kerkesat WHERE id = ${requestId}`;

  assert.equal(result[0].outcome, 'accepted');
  assert.equal(Number(state[0].vende), 0);
  assert.equal(request[0].status, 'pranuar');
});

test('kërkesa tjetër refuzohet kur vendi i fundit është zënë', { skip: !databaseUrl }, async () => {
  const { tripId, owner } = await prepare({ seats: 1 });
  const firstRequest = await addRequest(tripId);
  const secondRequest = await addRequest(tripId);

  const accepted = await sql`SELECT * FROM prano_kerkese(${firstRequest}::BIGINT, ${owner})`;
  const rejected = await sql`SELECT * FROM prano_kerkese(${secondRequest}::BIGINT, ${owner})`;
  const state = await sql`SELECT vende FROM udhetimet WHERE id = ${tripId}`;
  const request = await sql`SELECT status FROM kerkesat WHERE id = ${secondRequest}`;

  assert.equal(accepted[0].outcome, 'accepted');
  assert.equal(rejected[0].outcome, 'no_seats');
  assert.equal(Number(state[0].vende), 0);
  assert.equal(request[0].status, 'ne_pritje');
});

test('shoferi i një udhëtimi tjetër nuk mund ta pranojë kërkesën', { skip: !databaseUrl }, async () => {
  const { tripId, otherDriver } = await prepare({ seats: 1 });
  const requestId = await addRequest(tripId);

  const result = await sql`SELECT * FROM prano_kerkese(${requestId}::BIGINT, ${otherDriver})`;
  const state = await sql`SELECT vende FROM udhetimet WHERE id = ${tripId}`;
  const request = await sql`SELECT status FROM kerkesat WHERE id = ${requestId}`;

  assert.equal(result[0].outcome, 'forbidden');
  assert.equal(Number(state[0].vende), 1);
  assert.equal(request[0].status, 'ne_pritje');
});

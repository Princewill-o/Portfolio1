import assert from 'node:assert/strict';
import http from 'node:http';
import { once } from 'node:events';
import test from 'node:test';
import { createStudioPaymentHandler } from '../api/studio-payment.js';

test('Only the configured Stripe Payment Link is exposed, with separate production and test behavior', async t => {
  const env = {};
  const server = http.createServer(createStudioPaymentHandler(env));
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => server.close());
  const endpoint = 'http://127.0.0.1:' + server.address().port + '/api/studio-payment';

  const read = async (suffix = '') => {
    const response = await fetch(endpoint + suffix);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    return response.json();
  };

  assert.deepEqual(await read('?url=https://buy.stripe.com/NotAnAccountLink'), { available: false });

  for (const url of [
    'http://buy.stripe.com/ExampleLink',
    'https://buy.stripe.com.fake.example/ExampleLink',
    'https://user@buy.stripe.com/ExampleLink',
    'https://buy.stripe.com:8443/ExampleLink',
    'https://buy.stripe.com/ExampleLink?client_reference_id=Unexpected',
    'https://buy.stripe.com/',
  ]) {
    env.PRWL_STRIPE_PAYMENT_LINK = url;
    assert.deepEqual(await read(), { available: false });
  }

  env.PRWL_STRIPE_PAYMENT_LINK = ' https://buy.stripe.com/test_ExampleLink ';
  assert.deepEqual(await read(), {
    available: true,
    url: 'https://buy.stripe.com/test_ExampleLink',
    testMode: true,
  });

  env.VERCEL_ENV = 'production';
  assert.deepEqual(await read(), { available: false });

  env.PRWL_STRIPE_PAYMENT_LINK = 'https://buy.stripe.com/ExampleLiveLink';
  assert.deepEqual(await read(), {
    available: true,
    url: 'https://buy.stripe.com/ExampleLiveLink',
    testMode: false,
  });

  const refused = await fetch(endpoint, { method: 'POST' });
  assert.equal(refused.status, 405);
  assert.equal(refused.headers.get('allow'), 'GET');
});

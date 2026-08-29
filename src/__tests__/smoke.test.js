/**
 * End-to-end smoke test against a real HTTP server.
 *
 * Every other suite talks to `nock`, which patches Node's `http` module - so a suite that is
 * green proves the wrapper works against the mocking library, not against a socket. This file
 * deliberately uses no mocking at all: it starts a real server on an ephemeral port and asserts
 * that a request built by `createClient()` + `performRequest()` actually arrives there.
 */
import http from 'http';
import axios from 'axios';
import httpAdapter from 'axios/lib/adapters/http';
import createClient from '../service/createClient';
import createRequest from '../service/createRequest';

axios.defaults.adapter = httpAdapter;

describe('smoke (real HTTP server, no mocking)', () => {
    let server;
    let received;
    let baseURL;

    beforeAll(() => new Promise((resolve) => {
        server = http.createServer((req, res) => {
            received = { method: req.method, url: req.url, headers: req.headers };
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ hello: 'world' }));
        });

        server.listen(0, '127.0.0.1', () => {
            baseURL = `http://127.0.0.1:${server.address().port}/api`;
            resolve();
        });
    }));

    afterAll(() => new Promise(resolve => server.close(resolve)));

    test('performRequest reaches the server, joins baseURL and sends the expected headers', async () => {
        const client = createClient({ baseURL });

        const data = await client.performRequest(createRequest('get', '/hello'));

        expect(data).toEqual({ hello: 'world' });
        expect(received.method).toEqual('GET');
        expect(received.url).toEqual('/api/hello');
        expect(received.headers['x-requested-with']).toEqual('XMLHttpRequest');
    });

    test('performBaseRequest returns the full response', async () => {
        const client = createClient({ baseURL });

        const response = await client.performBaseRequest(createRequest('get', '/hello'));

        expect(response.status).toEqual(200);
        expect(response.data).toEqual({ hello: 'world' });
    });
});

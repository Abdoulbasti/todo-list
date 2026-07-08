import request from 'supertest';
import type { AddressInfo } from 'net';
import type { Server } from 'http';
import { app } from '../index';
import {describe, expect, it, jest, test, beforeAll, afterAll} from '@jest/globals';

const PORT_TEST = 4000;
const BASE_URL = `http://localhost:${PORT_TEST}`;

describe('GET /api/users/:id (HTTP reel sur le port 4000)', () => {
    let server: Server;

    // Demarre le vrai serveur Express sur le port 4000 avant tous les tests
    beforeAll((done) => {
        server = app.listen(PORT_TEST, done);
    });

    // Ferme le serveur apres tous les tests
    afterAll((done) => {
        server.close(done);
    });

    // Verification prealable : le serveur ecoute bien sur 4000
    describe('serveur', () => {
        it('doit ecouter sur le port 4000', () => {
        expect(server.listening).toBe(true);
        const address = server.address() as AddressInfo;
        expect(address).not.toBeNull();
        expect(address.port).toBe(PORT_TEST);
        });
    });

    // Cas 200 : id dynamique
    describe('cas de succes (200)', () => {
        it('retourne 200 + Alice quand id=1', async () => {
        const res = await request(BASE_URL).get('/api/users/1');

        expect(res.status).toBe(200);
        expect(res.body).toMatchObject({
            id: '1',
            email: 'alice.martin@example.com',
            firstname: 'Alice',
            lastname: 'Martin',
            birthDate: '1999-05-14',
        });
        });

        it('retourne 200 + Yassine quand id=2', async () => {
        const res = await request(BASE_URL).get('/api/users/2');

        expect(res.status).toBe(200);
        expect(res.body.id).toBe('2');
        expect(res.body.email).toBe('yassine.benali@example.com');
        });

        it('retourne 200 + Emma quand id=3 (prouve le dynamisme du parametre)', async () => {
        const res = await request(BASE_URL).get('/api/users/3');

        expect(res.status).toBe(200);
        expect(res.body.id).toBe('3');
        expect(res.body.email).toBe('emma.durand@example.com');
        });
    });

    // Cas 404 : id inexistant
    describe('cas d\'erreur (404)', () => {
        it('retourne 404 pour un id numerique inexistant (999)', async () => {
        const res = await request(BASE_URL).get('/api/users/999');

        expect(res.status).toBe(404);
        expect(res.body.error).toBe('User not found');
        expect(res.body.message).toContain('999');
        });

        it('retourne 404 pour un id non-numerique inexistant (abc)', async () => {
        const res = await request(BASE_URL).get('/api/users/abc');

        expect(res.status).toBe(404);
        expect(res.body.error).toBe('User not found');
        expect(res.body.message).toContain('abc');
        });
    });
});

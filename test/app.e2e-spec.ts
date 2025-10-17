import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;
  let createdRobotId: number;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('POST /robots creates robot', async () => {
    const response = await request(app.getHttpServer())
      .post('/robots')
      .expect(201);
    createdRobotId = (response.body as { id: number }).id;
  });

  it('GET /robots/:id finds robot by id', () => {
    return request(app.getHttpServer())
      .get(`/robots/${createdRobotId}`)
      .expect(200);
  });

  it('POST /robots/:id/history creates history for robot', () => {
    return request(app.getHttpServer())
      .post(`/robots/${createdRobotId}/history`)
      .send({ x: 2, y: 3, orientation: 'north' })
      .expect(201);
  });

  it('GET /robots/:id/history finds robot history', () => {
    return request(app.getHttpServer())
      .get(`/robots/${createdRobotId}/history`)
      .expect(200);
  });
});

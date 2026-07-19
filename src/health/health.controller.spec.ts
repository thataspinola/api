/// <reference types="jest" />

import { Test, TestingModule } from '@nestjs/testing'
import { PrismaService } from '../common/database/prisma.service.js'
import { HealthController } from './health.controller.js'

describe('HealthController', () => {
  let controller: HealthController
  let prisma: { $queryRaw: jest.Mock }

  beforeEach(async () => {
    prisma = {
      $queryRaw: jest.fn().mockResolvedValue([{ '?column?': 1 }]),
    }

    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [{ provide: PrismaService, useValue: prisma }],
    }).compile()

    controller = module.get(HealthController)
  })

  it('returns ok when the database responds', async () => {
    const result = await controller.check()

    expect(prisma.$queryRaw).toHaveBeenCalled()
    expect(result).toMatchObject({
      status: 'ok',
      database: 'connected',
    })
    expect(result.timestamp).toEqual(expect.any(String))
  })
})

import { Controller, Get } from '@nestjs/common'
import { PrismaService } from '../common/database/prisma.service.js'

type HealthResponse = {
  status: 'ok'
  database: 'connected'
  timestamp: string
}

@Controller('health')
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  async check(): Promise<HealthResponse> {
    await this.prisma.$queryRaw`SELECT 1`

    return {
      status: 'ok',
      database: 'connected',
      timestamp: new Date().toISOString(),
    }
  }
}

import { os } from '@orpc/server'
import * as z from 'zod'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['System'],
    summary: 'Health Check',
    description:
      'Public endpoint, no authentication required. Use this for uptime monitors\nand load balancers. Returns 200 for healthy or degraded, 503 for unhealthy.\n',
    successDescription: 'System is healthy or degraded (status field indicates which)',
  })
  .output(
    z.object({
      status: z
        .enum(['healthy', 'degraded', 'unhealthy'])
        .meta({ description: 'Overall health status' }),
      timestamp: z.iso.datetime({ offset: true }).meta({ description: 'Current server time' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

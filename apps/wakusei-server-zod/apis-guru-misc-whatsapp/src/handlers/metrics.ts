import { os } from '@orpc/server'
import * as z from 'zod'

export const getMetrics = os
  .route({
    method: 'GET',
    path: '/metrics',
    tags: ['Health'],
    summary: 'Get-Metrics (since v2.21.3)',
  })
  .input(z.object({ format: z.string().exactOptional() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

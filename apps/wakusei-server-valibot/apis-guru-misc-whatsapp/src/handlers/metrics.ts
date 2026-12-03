import { os } from '@orpc/server'
import * as v from 'valibot'

export const getMetrics = os
  .route({
    method: 'GET',
    path: '/metrics',
    tags: ['Health'],
    summary: 'Get-Metrics (since v2.21.3)',
  })
  .input(v.object({ format: v.optional(v.string()) }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    summary: ' Health',
    description:
      'health check endpoint\n\nReturns:\n    dict(unix=float): dict with unix time stamp',
    successDescription: 'Successful Response',
  })
  .output(z.record(z.string(), z.number()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    summary: ' Health',
    description:
      'health check endpoint\n\nReturns:\n    dict(unix=float): dict with unix time stamp',
    successDescription: 'Successful Response',
  })
  .output(v.record(v.string(), v.number()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

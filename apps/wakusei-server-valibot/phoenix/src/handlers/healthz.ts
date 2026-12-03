import { os } from '@orpc/server'
import * as v from 'valibot'

export const getHealthz = os
  .route({
    method: 'GET',
    path: '/healthz',
    summary: 'Check Healthz',
    successDescription: 'Successful Response',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

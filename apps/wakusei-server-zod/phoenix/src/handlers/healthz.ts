import { os } from '@orpc/server'
import * as z from 'zod'

export const getHealthz = os
  .route({
    method: 'GET',
    path: '/healthz',
    summary: 'Check Healthz',
    successDescription: 'Successful Response',
  })
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

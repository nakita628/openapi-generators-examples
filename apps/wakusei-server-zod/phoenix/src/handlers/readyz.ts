import { os } from '@orpc/server'
import * as z from 'zod'

export const getReadyz = os
  .route({
    method: 'GET',
    path: '/readyz',
    summary: 'Check Readyz',
    successDescription: 'Successful Response',
  })
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

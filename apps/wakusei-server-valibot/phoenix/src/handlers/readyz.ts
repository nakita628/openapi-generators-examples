import { os } from '@orpc/server'
import * as v from 'valibot'

export const getReadyz = os
  .route({
    method: 'GET',
    path: '/readyz',
    summary: 'Check Readyz',
    successDescription: 'Successful Response',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

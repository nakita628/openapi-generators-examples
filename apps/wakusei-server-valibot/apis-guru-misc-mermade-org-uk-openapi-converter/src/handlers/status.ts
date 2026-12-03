import { os } from '@orpc/server'
import * as v from 'valibot'

export const getStatus = os
  .route({
    method: 'GET',
    path: '/status',
    tags: ['metadata'],
    summary: 'Get the status of the API',
    successDescription: 'default',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'

export const getStatus = os
  .route({
    method: 'GET',
    path: '/status',
    tags: ['metadata'],
    summary: 'Get the status of the API',
    successDescription: 'default',
  })
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

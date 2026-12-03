import { os } from '@orpc/server'
import * as z from 'zod'

export const getStatus = os
  .route({
    method: 'GET',
    path: '/status',
    tags: ['status'],
    summary: 'Status of webapp.',
    successDescription: 'successful operation',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'

export const getStatus = os
  .route({
    method: 'GET',
    path: '/status',
    tags: ['status'],
    summary: 'Status of webapp.',
    successDescription: 'successful operation',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

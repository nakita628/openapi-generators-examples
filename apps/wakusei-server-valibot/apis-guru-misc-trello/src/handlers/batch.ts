import { os } from '@orpc/server'
import * as v from 'valibot'

export const getBatch = os
  .route({
    method: 'GET',
    path: '/batch',
    tags: ['batch'],
    summary: 'getBatch()',
    successDescription: 'Success',
  })
  .input(v.object({ urls: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

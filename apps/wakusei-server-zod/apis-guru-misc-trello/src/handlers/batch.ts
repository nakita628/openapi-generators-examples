import { os } from '@orpc/server'
import * as z from 'zod'

export const getBatch = os
  .route({
    method: 'GET',
    path: '/batch',
    tags: ['batch'],
    summary: 'getBatch()',
    successDescription: 'Success',
  })
  .input(z.object({ urls: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

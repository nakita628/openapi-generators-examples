import { os } from '@orpc/server'
import { type } from 'arktype'

export const getBatch = os
  .route({
    method: 'GET',
    path: '/batch',
    tags: ['batch'],
    summary: 'getBatch()',
    successDescription: 'Success',
  })
  .input(type({ urls: type('string'), key: type('string'), token: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

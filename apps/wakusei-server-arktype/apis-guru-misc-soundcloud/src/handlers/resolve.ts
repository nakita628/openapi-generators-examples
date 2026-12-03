import { os } from '@orpc/server'
import { type } from 'arktype'

export const getResolve = os
  .route({
    method: 'GET',
    path: '/resolve',
    tags: ['miscellaneous'],
    summary: 'Resolves soundcloud.com URLs to Resource URLs to use with the API.',
  })
  .input(type({ url: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

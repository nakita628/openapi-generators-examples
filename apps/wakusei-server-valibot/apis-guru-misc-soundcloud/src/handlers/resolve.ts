import { os } from '@orpc/server'
import * as v from 'valibot'

export const getResolve = os
  .route({
    method: 'GET',
    path: '/resolve',
    tags: ['miscellaneous'],
    summary: 'Resolves soundcloud.com URLs to Resource URLs to use with the API.',
  })
  .input(v.object({ url: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'

export const getResolve = os
  .route({
    method: 'GET',
    path: '/resolve',
    tags: ['miscellaneous'],
    summary: 'Resolves soundcloud.com URLs to Resource URLs to use with the API.',
  })
  .input(z.object({ url: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

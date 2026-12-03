import { os } from '@orpc/server'
import * as v from 'valibot'

export const postSearchUsers = os
  .route({
    method: 'POST',
    path: '/search_users',
    summary: 'search for users',
    successDescription: 'Returns a list of users.',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

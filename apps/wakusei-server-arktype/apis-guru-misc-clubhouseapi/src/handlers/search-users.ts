import { os } from '@orpc/server'
import { type } from 'arktype'

export const postSearchUsers = os
  .route({
    method: 'POST',
    path: '/search_users',
    summary: 'search for users',
    successDescription: 'Returns a list of users.',
  })
  .input(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

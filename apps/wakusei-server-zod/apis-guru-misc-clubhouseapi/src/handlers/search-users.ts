import { os } from '@orpc/server'
import * as z from 'zod'

export const postSearchUsers = os
  .route({
    method: 'POST',
    path: '/search_users',
    summary: 'search for users',
    successDescription: 'Returns a list of users.',
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'

export const postSearchClubs = os
  .route({
    method: 'POST',
    path: '/search_clubs',
    summary: 'search clubs.',
    successDescription: 'Returns a list of clubs.',
  })
  .input(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

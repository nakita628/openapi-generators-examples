import { os } from '@orpc/server'
import * as v from 'valibot'

export const postSearchClubs = os
  .route({
    method: 'POST',
    path: '/search_clubs',
    summary: 'search clubs.',
    successDescription: 'Returns a list of clubs.',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

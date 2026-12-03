import { os } from '@orpc/server'
import * as z from 'zod'

export const postSearchClubs = os
  .route({
    method: 'POST',
    path: '/search_clubs',
    summary: 'search clubs.',
    successDescription: 'Returns a list of clubs.',
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

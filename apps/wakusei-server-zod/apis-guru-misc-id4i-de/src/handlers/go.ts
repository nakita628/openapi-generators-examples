import { os } from '@orpc/server'
import * as z from 'zod'

export const getGoGuid = os
  .route({
    method: 'GET',
    path: '/go/{guid}',
    tags: ['Public Services'],
    summary: 'Forward',
    description: 'Forwarding to the designated route defined in the routing,',
  })
  .input(z.object({ guid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGoGuid = os
  .route({
    method: 'GET',
    path: '/go/{guid}',
    tags: ['Public Services'],
    summary: 'Forward',
    description: 'Forwarding to the designated route defined in the routing,',
  })
  .input(v.object({ guid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

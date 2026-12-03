import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGoGuid = os
  .route({
    method: 'GET',
    path: '/go/{guid}',
    tags: ['Public Services'],
    summary: 'Forward',
    description: 'Forwarding to the designated route defined in the routing,',
  })
  .input(type({ guid: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

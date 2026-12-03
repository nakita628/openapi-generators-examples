import { os } from '@orpc/server'
import { type } from 'arktype'
import { WhoIsResponseSchema } from '../components'

export const getWhoisId4n = os
  .route({
    method: 'GET',
    path: '/whois/{id4n}',
    tags: ['Public Services', 'WhoIs'],
    summary: 'Resolve owner of id4n',
  })
  .input(type({ id4n: type('string') }))
  .output(WhoIsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

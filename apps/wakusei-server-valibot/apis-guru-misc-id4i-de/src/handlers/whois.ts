import { os } from '@orpc/server'
import * as v from 'valibot'
import { WhoIsResponseSchema } from '../components'

export const getWhoisId4n = os
  .route({
    method: 'GET',
    path: '/whois/{id4n}',
    tags: ['Public Services', 'WhoIs'],
    summary: 'Resolve owner of id4n',
  })
  .input(v.object({ id4n: v.string() }))
  .output(WhoIsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

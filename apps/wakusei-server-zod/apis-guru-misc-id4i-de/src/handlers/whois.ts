import { os } from '@orpc/server'
import * as z from 'zod'
import { WhoIsResponseSchema } from '../components'

export const getWhoisId4n = os
  .route({
    method: 'GET',
    path: '/whois/{id4n}',
    tags: ['Public Services', 'WhoIs'],
    summary: 'Resolve owner of id4n',
  })
  .input(z.object({ id4n: z.string() }))
  .output(WhoIsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

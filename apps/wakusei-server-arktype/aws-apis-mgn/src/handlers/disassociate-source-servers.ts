import { os } from '@orpc/server'
import { type } from 'arktype'
import { DisassociateSourceServersResponseSchema, SourceServerIDSchema } from '../components'

export const postDisassociateSourceServers = os
  .route({
    method: 'POST',
    path: '/DisassociateSourceServers',
    description: 'Disassociate source servers from application.',
    successDescription: 'Success',
  })
  .input(
    type({
      applicationID: type('string')
        .and(/^app-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe('Application ID.'),
      sourceServerIDs: type(type(SourceServerIDSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('Source server IDs list.'),
    }),
  )
  .output(DisassociateSourceServersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

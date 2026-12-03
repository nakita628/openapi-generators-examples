import { os } from '@orpc/server'
import { type } from 'arktype'
import { AssociateSourceServersResponseSchema, SourceServerIDSchema } from '../components'

export const postAssociateSourceServers = os
  .route({
    method: 'POST',
    path: '/AssociateSourceServers',
    description: 'Associate source servers to application.',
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
  .output(AssociateSourceServersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

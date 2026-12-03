import { os } from '@orpc/server'
import { type } from 'arktype'
import { ReplicationConfigurationSchema } from '../components'

export const postGetReplicationConfiguration = os
  .route({
    method: 'POST',
    path: '/GetReplicationConfiguration',
    description: 'Lists all ReplicationConfigurations, filtered by Source Server ID.',
    successDescription: 'Success',
  })
  .input(
    type({
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Request to get Replication Configuration by Source Server ID.'),
    }),
  )
  .output(ReplicationConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

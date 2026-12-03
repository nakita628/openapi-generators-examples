import { os } from '@orpc/server'
import { type } from 'arktype'
import { SourceServerSchema } from '../components'

export const postUpdateSourceServerReplicationType = os
  .route({
    method: 'POST',
    path: '/UpdateSourceServerReplicationType',
    description:
      'Allows you to change between the AGENT_BASED replication type and the SNAPSHOT_SHIPPING replication type.',
    successDescription: 'Success',
  })
  .input(
    type({
      replicationType: type("'AGENT_BASED' | 'SNAPSHOT_SHIPPING'").describe(
        'Replication type to which to update source server.',
      ),
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('ID of source server on which to update replication type.'),
    }),
  )
  .output(SourceServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

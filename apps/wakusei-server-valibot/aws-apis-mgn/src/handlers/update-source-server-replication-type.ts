import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      replicationType: v.pipe(
        v.picklist(['AGENT_BASED', 'SNAPSHOT_SHIPPING']),
        v.description('Replication type to which to update source server.'),
      ),
      sourceServerID: v.pipe(
        v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
        v.description('ID of source server on which to update replication type.'),
      ),
    }),
  )
  .output(SourceServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

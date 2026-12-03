import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      replicationType: z
        .enum(['AGENT_BASED', 'SNAPSHOT_SHIPPING'])
        .meta({ description: 'Replication type to which to update source server.' }),
      sourceServerID: z
        .string()
        .regex(/^s-[0-9a-zA-Z]{17}$/)
        .length(19)
        .meta({ description: 'ID of source server on which to update replication type.' }),
    }),
  )
  .output(SourceServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

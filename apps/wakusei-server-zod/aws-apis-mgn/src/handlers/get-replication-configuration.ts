import { os } from '@orpc/server'
import * as z from 'zod'
import { ReplicationConfigurationSchema } from '../components'

export const postGetReplicationConfiguration = os
  .route({
    method: 'POST',
    path: '/GetReplicationConfiguration',
    description: 'Lists all ReplicationConfigurations, filtered by Source Server ID.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      sourceServerID: z
        .string()
        .regex(/^s-[0-9a-zA-Z]{17}$/)
        .length(19)
        .meta({ description: 'Request to get Replication Configuration by Source Server ID.' }),
    }),
  )
  .output(ReplicationConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

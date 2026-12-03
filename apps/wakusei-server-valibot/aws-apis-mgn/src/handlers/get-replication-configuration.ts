import { os } from '@orpc/server'
import * as v from 'valibot'
import { ReplicationConfigurationSchema } from '../components'

export const postGetReplicationConfiguration = os
  .route({
    method: 'POST',
    path: '/GetReplicationConfiguration',
    description: 'Lists all ReplicationConfigurations, filtered by Source Server ID.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      sourceServerID: v.pipe(
        v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
        v.description('Request to get Replication Configuration by Source Server ID.'),
      ),
    }),
  )
  .output(ReplicationConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

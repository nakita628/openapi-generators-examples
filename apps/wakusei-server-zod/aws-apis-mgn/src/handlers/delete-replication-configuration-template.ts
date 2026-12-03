import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteReplicationConfigurationTemplateResponseSchema } from '../components'

export const postDeleteReplicationConfigurationTemplate = os
  .route({
    method: 'POST',
    path: '/DeleteReplicationConfigurationTemplate',
    description: 'Deletes a single Replication Configuration Template by ID',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      replicationConfigurationTemplateID: z
        .string()
        .regex(/^rct-[0-9a-zA-Z]{17}$/)
        .length(21)
        .meta({
          description:
            'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
        }),
    }),
  )
  .output(DeleteReplicationConfigurationTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

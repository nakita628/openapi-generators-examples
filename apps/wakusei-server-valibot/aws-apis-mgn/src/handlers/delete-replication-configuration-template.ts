import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      replicationConfigurationTemplateID: v.pipe(
        v.pipe(v.string(), v.regex(/^rct-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
        v.description(
          'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
        ),
      ),
    }),
  )
  .output(DeleteReplicationConfigurationTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

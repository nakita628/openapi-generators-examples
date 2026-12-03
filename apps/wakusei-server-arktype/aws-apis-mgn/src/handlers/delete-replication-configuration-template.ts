import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      replicationConfigurationTemplateID: type('string')
        .and(/^rct-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe(
          'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
        ),
    }),
  )
  .output(DeleteReplicationConfigurationTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

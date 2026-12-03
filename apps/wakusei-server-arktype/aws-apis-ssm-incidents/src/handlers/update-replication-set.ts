import { os } from '@orpc/server'
import { type } from 'arktype'
import { UpdateReplicationSetActionSchema, UpdateReplicationSetOutputSchema } from '../components'

export const postUpdateReplicationSet = os
  .route({
    method: 'POST',
    path: '/updateReplicationSet',
    description: 'Add or delete Regions from your replication set.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      actions: type(type(UpdateReplicationSetActionSchema).array())
        .and(type('unknown[] == 1'))
        .describe('An action to add or delete a Region.'),
      arn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe("The Amazon Resource Name (ARN) of the replication set you're updating."),
      'clientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A token that ensures that the operation is called only once with the specified details.',
        ),
    }),
  )
  .output(UpdateReplicationSetOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

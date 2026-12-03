import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      actions: v.pipe(
        v.pipe(v.array(UpdateReplicationSetActionSchema), v.length(1)),
        v.description('An action to add or delete a Region.'),
      ),
      arn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
        v.description("The Amazon Resource Name (ARN) of the replication set you're updating."),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
          v.description(
            'A token that ensures that the operation is called only once with the specified details.',
          ),
        ),
      ),
    }),
  )
  .output(UpdateReplicationSetOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

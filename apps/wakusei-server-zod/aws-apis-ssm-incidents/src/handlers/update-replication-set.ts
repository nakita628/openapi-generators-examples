import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      actions: z
        .array(UpdateReplicationSetActionSchema)
        .length(1)
        .meta({ description: 'An action to add or delete a Region.' }),
      arn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000)
        .meta({
          description: "The Amazon Resource Name (ARN) of the replication set you're updating.",
        }),
      clientToken: z
        .string()
        .min(0)
        .max(128)
        .meta({
          description:
            'A token that ensures that the operation is called only once with the specified details.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateReplicationSetOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

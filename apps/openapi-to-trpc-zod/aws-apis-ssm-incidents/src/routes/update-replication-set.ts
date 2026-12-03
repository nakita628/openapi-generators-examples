import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UpdateReplicationSetActionSchema, UpdateReplicationSetOutputSchema } from '../components'

const t = initTRPC.create()

export const updateReplicationSetRouter = t.router({
  postUpdateReplicationSet: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

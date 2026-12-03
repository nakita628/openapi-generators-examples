import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UpdateDeletionProtectionOutputSchema } from '../components'

const t = initTRPC.create()

export const updateDeletionProtectionRouter = t.router({
  postUpdateDeletionProtection: t.procedure
    .input(
      z.object({
        arn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000)
          .meta({
            description: 'The Amazon Resource Name (ARN) of the replication set to update.',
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
        deletionProtected: z
          .boolean()
          .meta({
            description: 'Specifies if deletion protection is turned on or off in your account. ',
          }),
      }),
    )
    .output(UpdateDeletionProtectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

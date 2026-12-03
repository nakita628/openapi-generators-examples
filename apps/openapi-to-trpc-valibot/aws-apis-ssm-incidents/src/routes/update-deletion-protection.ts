import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UpdateDeletionProtectionOutputSchema } from '../components'

const t = initTRPC.create()

export const updateDeletionProtectionRouter = t.router({
  postUpdateDeletionProtection: t.procedure
    .input(
      v.object({
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description('The Amazon Resource Name (ARN) of the replication set to update.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
            v.description(
              'A token that ensures that the operation is called only once with the specified details.',
            ),
          ),
        ),
        deletionProtected: v.pipe(
          v.boolean(),
          v.description('Specifies if deletion protection is turned on or off in your account. '),
        ),
      }),
    )
    .output(UpdateDeletionProtectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

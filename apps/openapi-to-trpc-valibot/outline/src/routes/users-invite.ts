import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InviteSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersInviteRouter = t.router({
  postUsersInvite: t.procedure
    .input(
      v.object({
        invites: v.array(InviteSchema),
        suppressEmail: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(v.object({ sent: v.array(InviteSchema), users: v.array(UserSchema) })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

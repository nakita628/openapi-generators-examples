import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InviteSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersInviteRouter = t.router({
  postUsersInvite: t.procedure
    .input(
      z.object({
        invites: z.array(InviteSchema),
        suppressEmail: z
          .boolean()
          .meta({
            description:
              'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            sent: z.array(InviteSchema).exactOptional(),
            users: z.array(UserSchema).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

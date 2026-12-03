import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserInviteSchema } from '../components'

const t = initTRPC.create()

export const userInvitesRouter = t.router({
  getUserInvitesUserInviteId: t.procedure
    .input(z.object({ userInviteId: z.string() }))
    .output(UserInviteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserInvitesUserInviteId: t.procedure
    .input(z.object({ userInviteId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserInvitesUserInviteIdResend: t.procedure
    .input(z.object({ userInviteId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

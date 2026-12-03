import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserInviteSchema } from '../components'

const t = initTRPC.create()

export const userInvitesRouter = t.router({
  getUserInvitesUserInviteId: t.procedure
    .input(v.object({ userInviteId: v.string() }))
    .output(UserInviteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserInvitesUserInviteId: t.procedure
    .input(v.object({ userInviteId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserInvitesUserInviteIdResend: t.procedure
    .input(v.object({ userInviteId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IdSchema, InviteJoinResponseSchema, InviteResponseSchema } from '../components'

const t = initTRPC.create()

export const invitesRouter = t.router({
  getInvitesTarget: t.procedure
    .input(z.object({ target: IdSchema }))
    .output(InviteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitesTarget: t.procedure
    .input(z.object({ target: IdSchema }))
    .output(InviteJoinResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInvitesTarget: t.procedure.input(z.object({ target: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

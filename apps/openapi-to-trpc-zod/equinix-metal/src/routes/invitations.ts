import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InvitationListSchema, InvitationSchema, MembershipSchema } from '../components'

const t = initTRPC.create()

export const invitationsRouter = t.router({
  getInvitations: t.procedure
    .input(
      z.object({
        include: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(InvitationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitationsId: t.procedure
    .input(z.object({ id: z.uuid(), include: z.array(z.string()).exactOptional() }))
    .output(InvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvitationsId: t.procedure
    .input(z.object({ id: z.uuid(), include: z.array(z.string()).exactOptional() }))
    .output(MembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInvitationsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

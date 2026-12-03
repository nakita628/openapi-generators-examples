import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MembershipSchema } from '../components'

const t = initTRPC.create()

export const membershipsRouter = t.router({
  getMembershipsId: t.procedure
    .input(z.object({ id: z.uuid(), include: z.array(z.string()).exactOptional() }))
    .output(MembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembershipsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        role: z.array(z.string()).exactOptional(),
      }),
    )
    .output(MembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembershipsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

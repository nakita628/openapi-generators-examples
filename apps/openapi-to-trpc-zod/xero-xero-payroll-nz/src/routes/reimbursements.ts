import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ReimbursementObjectSchema, ReimbursementSchema, ReimbursementsSchema } from '../components'

const t = initTRPC.create()

export const ReimbursementsRouter = t.router({
  getReimbursements: t.procedure
    .input(z.object({ page: z.int().exactOptional() }))
    .output(ReimbursementsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReimbursements: t.procedure
    .input(ReimbursementSchema)
    .output(ReimbursementObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReimbursementsReimbursementID: t.procedure
    .input(z.object({ ReimbursementID: z.uuid() }))
    .output(ReimbursementObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

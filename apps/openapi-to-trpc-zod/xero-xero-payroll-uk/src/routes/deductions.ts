import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeductionObjectSchema, DeductionSchema, DeductionsSchema } from '../components'

const t = initTRPC.create()

export const DeductionsRouter = t.router({
  getDeductions: t.procedure
    .input(z.object({ page: z.int().exactOptional() }))
    .output(DeductionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeductions: t.procedure
    .input(DeductionSchema)
    .output(DeductionObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeductionsDeductionId: t.procedure
    .input(z.object({ deductionId: z.uuid() }))
    .output(DeductionObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

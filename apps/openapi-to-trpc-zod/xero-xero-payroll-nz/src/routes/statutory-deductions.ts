import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StatutoryDeductionObjectSchema, StatutoryDeductionsSchema } from '../components'

const t = initTRPC.create()

export const StatutoryDeductionsRouter = t.router({
  getStatutoryDeductions: t.procedure
    .input(z.object({ page: z.int().exactOptional() }))
    .output(StatutoryDeductionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatutoryDeductionsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(StatutoryDeductionObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

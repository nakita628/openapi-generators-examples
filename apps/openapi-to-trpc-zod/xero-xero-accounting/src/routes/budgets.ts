import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BudgetsSchema } from '../components'

const t = initTRPC.create()

export const BudgetsRouter = t.router({
  getBudgets: t.procedure
    .input(
      z.object({
        IDs: z.string().exactOptional(),
        DateTo: z.iso.date().exactOptional(),
        DateFrom: z.iso.date().exactOptional(),
      }),
    )
    .output(BudgetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetID: t.procedure
    .input(
      z.object({
        BudgetID: z.uuid(),
        DateTo: z.iso.date().exactOptional(),
        DateFrom: z.iso.date().exactOptional(),
      }),
    )
    .output(BudgetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

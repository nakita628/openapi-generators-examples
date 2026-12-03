import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CashValidationResponseSchema } from '../components'

const t = initTRPC.create()

export const CashValidationRouter = t.router({
  getCashValidation: t.procedure
    .input(
      z.object({
        balanceDate: z.string().exactOptional(),
        asAtSystemDate: z.string().exactOptional(),
        beginDate: z.string().exactOptional(),
      }),
    )
    .output(z.array(CashValidationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

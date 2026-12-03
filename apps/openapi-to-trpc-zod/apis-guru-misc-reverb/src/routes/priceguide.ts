import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const priceguideRouter = t.router({
  getPriceguideIdTransactionsSummary: t.procedure
    .input(
      z.object({
        id: z.string(),
        number_of_months: z.int().default(3).exactOptional(),
        condition: z.string().default('used').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

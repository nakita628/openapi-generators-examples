import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetInsiderTransactions200ResponseSchema } from '../components'

const t = initTRPC.create()

export const insiderTransactionsRouter = t.router({
  getInsiderTransactions: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        country: z.string().exactOptional(),
      }),
    )
    .output(GetInsiderTransactions200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

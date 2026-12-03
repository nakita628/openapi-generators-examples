import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetInsiderTransactions200ResponseSchema } from '../components'

const t = initTRPC.create()

export const insiderTransactionsRouter = t.router({
  getInsiderTransactions: t.procedure
    .input(
      v.partial(
        v.object({
          symbol: v.string(),
          figi: v.string(),
          isin: v.string(),
          cusip: v.string(),
          exchange: v.string(),
          mic_code: v.string(),
          country: v.string(),
        }),
      ),
    )
    .output(GetInsiderTransactions200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

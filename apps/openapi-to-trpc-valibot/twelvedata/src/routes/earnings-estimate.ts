import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetEarningsEstimate200ResponseSchema } from '../components'

const t = initTRPC.create()

export const earningsEstimateRouter = t.router({
  getEarningsEstimate: t.procedure
    .input(
      v.partial(
        v.object({
          symbol: v.string(),
          figi: v.string(),
          isin: v.string(),
          cusip: v.string(),
          country: v.string(),
          exchange: v.string(),
          mic_code: v.string(),
        }),
      ),
    )
    .output(GetEarningsEstimate200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

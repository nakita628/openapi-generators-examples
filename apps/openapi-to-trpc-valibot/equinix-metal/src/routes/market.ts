import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  SpotMarketPricesListSchema,
  SpotMarketPricesPerMetroListSchema,
  SpotPricesHistoryReportSchema,
} from '../components'

const t = initTRPC.create()

export const marketRouter = t.router({
  getMarketSpotPrices: t.procedure
    .input(v.partial(v.object({ facility: v.string(), plan: v.string() })))
    .output(SpotMarketPricesListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketSpotPricesHistory: t.procedure
    .input(
      v.object({
        facility: v.string(),
        plan: v.string(),
        metro: v.optional(v.string()),
        from: v.string(),
        until: v.string(),
      }),
    )
    .output(SpotPricesHistoryReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketSpotPricesMetros: t.procedure
    .input(v.partial(v.object({ metro: v.string(), plan: v.string() })))
    .output(SpotMarketPricesPerMetroListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

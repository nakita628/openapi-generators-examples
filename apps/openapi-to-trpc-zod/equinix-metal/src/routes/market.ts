import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SpotMarketPricesListSchema,
  SpotMarketPricesPerMetroListSchema,
  SpotPricesHistoryReportSchema,
} from '../components'

const t = initTRPC.create()

export const marketRouter = t.router({
  getMarketSpotPrices: t.procedure
    .input(z.object({ facility: z.string().exactOptional(), plan: z.string().exactOptional() }))
    .output(SpotMarketPricesListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketSpotPricesHistory: t.procedure
    .input(
      z.object({
        facility: z.string(),
        plan: z.string(),
        metro: z.string().exactOptional(),
        from: z.string(),
        until: z.string(),
      }),
    )
    .output(SpotPricesHistoryReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketSpotPricesMetros: t.procedure
    .input(z.object({ metro: z.string().exactOptional(), plan: z.string().exactOptional() }))
    .output(SpotMarketPricesPerMetroListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

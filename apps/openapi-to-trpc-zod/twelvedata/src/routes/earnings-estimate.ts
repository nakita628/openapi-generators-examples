import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetEarningsEstimate200ResponseSchema } from '../components'

const t = initTRPC.create()

export const earningsEstimateRouter = t.router({
  getEarningsEstimate: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        country: z.string().exactOptional(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
      }),
    )
    .output(GetEarningsEstimate200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetRevenueEstimate200ResponseSchema } from '../components'

const t = initTRPC.create()

export const revenueEstimateRouter = t.router({
  getRevenueEstimate: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        country: z.string().exactOptional(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        dp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(5n)
          .exactOptional(),
      }),
    )
    .output(GetRevenueEstimate200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

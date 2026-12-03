import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetSplits200ResponseSchema, RangeSplitsEnumSchema } from '../components'

const t = initTRPC.create()

export const splitsRouter = t.router({
  getSplits: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        country: z.string().exactOptional(),
        range: RangeSplitsEnumSchema.exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
      }),
    )
    .output(GetSplits200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetEarliestTimestamp200ResponseSchema, IntervalEnumSchema } from '../components'

const t = initTRPC.create()

export const earliestTimestampRouter = t.router({
  getEarliestTimestamp: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        interval: IntervalEnumSchema,
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        timezone: z.string().default('Exchange').exactOptional(),
      }),
    )
    .output(GetEarliestTimestamp200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

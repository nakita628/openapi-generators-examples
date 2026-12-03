import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetEarliestTimestamp200ResponseSchema, IntervalEnumSchema } from '../components'

const t = initTRPC.create()

export const earliestTimestampRouter = t.router({
  getEarliestTimestamp: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        timezone: v.optional(v.string(), 'Exchange'),
      }),
    )
    .output(GetEarliestTimestamp200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

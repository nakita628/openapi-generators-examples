import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetDividends200ResponseSchema, RangeEnumSchema } from '../components'

const t = initTRPC.create()

export const dividendsRouter = t.router({
  getDividends: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        range: v.optional(RangeEnumSchema),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        adjust: v.optional(v.boolean(), true),
      }),
    )
    .output(GetDividends200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

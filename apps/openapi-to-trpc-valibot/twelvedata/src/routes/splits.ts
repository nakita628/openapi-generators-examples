import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetSplits200ResponseSchema, RangeSplitsEnumSchema } from '../components'

const t = initTRPC.create()

export const splitsRouter = t.router({
  getSplits: t.procedure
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
          range: RangeSplitsEnumSchema,
          start_date: v.string(),
          end_date: v.string(),
        }),
      ),
    )
    .output(GetSplits200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

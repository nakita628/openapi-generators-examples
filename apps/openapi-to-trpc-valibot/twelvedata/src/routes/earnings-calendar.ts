import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FormatEnumSchema, GetEarningsCalendar200ResponseSchema } from '../components'

const t = initTRPC.create()

export const earningsCalendarRouter = t.router({
  getEarningsCalendar: t.procedure
    .input(
      v.object({
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.string(), ';'),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        dp: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          2n,
        ),
      }),
    )
    .output(GetEarningsCalendar200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

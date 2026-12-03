import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AdjustEnumSchema,
  FormatEnumSchema,
  GetTimeSeriesIchimoku200ResponseSchema,
  IntervalEnumSchema,
  OrderEnumSchema,
  TypeEnumSchema,
} from '../components'

const t = initTRPC.create()

export const ichimokuRouter = t.router({
  getIchimoku: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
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
          30n,
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.string(), 'Exchange'),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(v.boolean(), false),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.string(), ';'),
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
          -1n,
        ),
        previous_close: v.optional(v.boolean(), false),
        adjust: v.optional(AdjustEnumSchema),
        conversion_line_period: v.optional(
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
          9n,
        ),
        base_line_period: v.optional(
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
          26n,
        ),
        leading_span_b_period: v.optional(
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
          52n,
        ),
        lagging_span_period: v.optional(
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
          26n,
        ),
        include_ahead_span_period: v.optional(v.boolean(), true),
        include_ohlc: v.optional(v.boolean(), false),
      }),
    )
    .output(GetTimeSeriesIchimoku200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

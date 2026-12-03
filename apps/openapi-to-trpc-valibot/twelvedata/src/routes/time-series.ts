import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AdjustEnumSchema,
  FormatEnumSchema,
  GetTimeSeries200ResponseSchema,
  GetTimeSeriesCross200ResponseSchema,
  IntervalEnumSchema,
  OrderEnumSchema,
  TypeEnumSchema,
} from '../components'

const t = initTRPC.create()

export const timeSeriesRouter = t.router({
  getTimeSeries: t.procedure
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
      }),
    )
    .output(GetTimeSeries200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimeSeriesCross: t.procedure
    .input(
      v.object({
        base: v.string(),
        base_type: v.optional(v.string()),
        base_exchange: v.optional(v.string()),
        base_mic_code: v.optional(v.string()),
        quote: v.string(),
        quote_type: v.optional(v.string()),
        quote_exchange: v.optional(v.string()),
        quote_mic_code: v.optional(v.string()),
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
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.string(), ';'),
        prepost: v.optional(v.boolean(), false),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        adjust: v.optional(v.boolean(), true),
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
          5n,
        ),
        timezone: v.optional(v.string()),
      }),
    )
    .output(GetTimeSeriesCross200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

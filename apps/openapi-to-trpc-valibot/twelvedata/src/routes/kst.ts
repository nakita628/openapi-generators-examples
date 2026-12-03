import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AdjustEnumSchema,
  FormatEnumSchema,
  GetTimeSeriesKst200ResponseSchema,
  IntervalEnumSchema,
  OrderEnumSchema,
  TypeEnumSchema,
} from '../components'

const t = initTRPC.create()

export const kstRouter = t.router({
  getKst: t.procedure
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
        roc_period_1: v.optional(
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
          10n,
        ),
        roc_period_2: v.optional(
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
          15n,
        ),
        roc_period_3: v.optional(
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
          20n,
        ),
        roc_period_4: v.optional(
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
        sma_period_1: v.optional(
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
          10n,
        ),
        sma_period_2: v.optional(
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
          10n,
        ),
        sma_period_3: v.optional(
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
          10n,
        ),
        sma_period_4: v.optional(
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
          15n,
        ),
        signal_period: v.optional(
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
        include_ohlc: v.optional(v.boolean(), false),
      }),
    )
    .output(GetTimeSeriesKst200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

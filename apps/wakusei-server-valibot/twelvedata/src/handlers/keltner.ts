import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AdjustEnumSchema,
  FormatEnumSchema,
  GetTimeSeriesKeltner200ResponseSchema,
  IntervalEnumSchema,
  MaTypeEnumSchema,
  OrderEnumSchema,
  SeriesTypeEnumSchema,
  TypeEnumSchema,
} from '../components'

export const getKeltner = os
  .route({
    method: 'GET',
    path: '/keltner',
    tags: ['technical_indicator'],
    summary: 'Keltner channel',
    description:
      "The Keltner Channel endpoint provides data for a volatility-based technical indicator that combines the Exponential Moving Average (EMA) and the Average True Range (ATR) to form a channel around a security's price. This endpoint returns the upper, middle, and lower bands of the channel, which can be used to identify potential overbought or oversold conditions, assess trend direction, and detect possible price breakouts.",
  })
  .input(
    v.object({
      symbol: v.optional(v.string()),
      isin: v.optional(v.string()),
      figi: v.optional(v.string()),
      cusip: v.optional(v.string()),
      interval: IntervalEnumSchema,
      outputsize: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '30',
        ),
      ),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      country: v.optional(v.string()),
      type: v.optional(TypeEnumSchema),
      timezone: v.optional(v.optional(v.string(), 'Exchange')),
      start_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
      date: v.optional(v.string()),
      order: v.optional(OrderEnumSchema),
      prepost: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      format: v.optional(FormatEnumSchema),
      delimiter: v.optional(v.optional(v.string(), ';')),
      dp: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '-1',
        ),
      ),
      previous_close: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      adjust: v.optional(AdjustEnumSchema),
      time_period: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '20',
        ),
      ),
      atr_time_period: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '10',
        ),
      ),
      multiplier: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '2',
        ),
      ),
      series_type: v.optional(SeriesTypeEnumSchema),
      ma_type: v.optional(MaTypeEnumSchema),
      include_ohlc: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(GetTimeSeriesKeltner200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

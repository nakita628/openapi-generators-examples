import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AdjustEnumSchema,
  FormatEnumSchema,
  GetTimeSeriesHeikinashiCandles200ResponseSchema,
  IntervalEnumSchema,
  OrderEnumSchema,
  TypeEnumSchema,
} from '../components'

export const getHeikinashicandles = os
  .route({
    method: 'GET',
    path: '/heikinashicandles',
    tags: ['technical_indicator'],
    summary: 'Heikinashi candles',
    description:
      'The heikinashi candles endpoint provides smoothed candlestick data by averaging price information to reduce market noise. It returns a series of Heikin Ashi candles, which include open, high, low, and close values, making it easier to identify trends and potential reversals in asset prices. This endpoint is useful for traders and analysts seeking a clearer view of market trends without the volatility present in traditional candlestick charts.',
  })
  .input(
    type({
      'symbol?': type('string'),
      'isin?': type('string'),
      'figi?': type('string'),
      'cusip?': type('string'),
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': type('string'),
      'mic_code?': type('string'),
      'country?': type('string'),
      'type?': TypeEnumSchema,
      'timezone?': type('string'),
      'start_date?': type('string'),
      'end_date?': type('string'),
      'date?': type('string'),
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': type('string'),
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(GetTimeSeriesHeikinashiCandles200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AdjustEnumSchema,
  FormatEnumSchema,
  GetTimeSeriesHlc3200ResponseSchema,
  IntervalEnumSchema,
  OrderEnumSchema,
  TypeEnumSchema,
} from '../components'

export const getHlc3 = os
  .route({
    method: 'GET',
    path: '/hlc3',
    tags: ['technical_indicator'],
    summary: 'High, low, close average',
    description:
      "The High, Low, Close Average (HLC3) endpoint calculates and returns the average of a security's high, low, and close prices for a specified period. This endpoint provides a straightforward metric to assess price trends, helping users quickly identify the average price level of a security over time.",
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
  .output(GetTimeSeriesHlc3200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

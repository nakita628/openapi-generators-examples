import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AdjustEnumSchema,
  FormatEnumSchema,
  GetTimeSeriesSqrt200ResponseSchema,
  IntervalEnumSchema,
  OrderEnumSchema,
  SeriesTypeEnumSchema,
  TypeEnumSchema,
} from '../components'

export const getSqrt = os
  .route({
    method: 'GET',
    path: '/sqrt',
    tags: ['technical_indicator'],
    summary: 'Square root',
    description:
      'The Square Root (SQRT) endpoint computes the square root of a specified numerical input. It returns a single numerical value representing the square root, which can be used in various mathematical computations or financial models requiring this specific transformation.',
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
      'series_type?': SeriesTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(GetTimeSeriesSqrt200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

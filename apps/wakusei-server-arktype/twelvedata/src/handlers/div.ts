import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AdjustEnumSchema,
  FormatEnumSchema,
  GetTimeSeriesDiv200ResponseSchema,
  IntervalEnumSchema,
  OrderEnumSchema,
  SeriesTypeEnumSchema,
  TypeEnumSchema,
} from '../components'

export const getDiv = os
  .route({
    method: 'GET',
    path: '/div',
    tags: ['technical_indicator'],
    summary: 'Division',
    description:
      'The Division (DIV) endpoint calculates the result of dividing one data series by another, providing a normalized output. It is commonly used to combine or adjust multiple technical indicators or price data for comparative analysis. This endpoint returns the division results as a time series, allowing users to easily interpret and utilize the normalized data in their financial models or charts.',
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
      'series_type_1?': SeriesTypeEnumSchema,
      'series_type_2?': SeriesTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(GetTimeSeriesDiv200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

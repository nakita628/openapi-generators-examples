import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  FormatEnumSchema,
  GetQuote200ResponseSchema,
  IntervalEnumSchema,
  TypeEnumSchema,
} from '../components'

export const getQuote = os
  .route({
    method: 'GET',
    path: '/quote',
    tags: ['market_data'],
    summary: 'Quote',
    description:
      'The quote endpoint provides real-time data for a selected financial instrument, returning essential information such as the latest price, open, high, low, close, volume, and price change. This endpoint is ideal for users needing up-to-date market data to track price movements and trading activity for specific stocks, ETFs, or other securities.',
  })
  .input(
    type({
      'symbol?': type('string'),
      'figi?': type('string'),
      'isin?': type('string'),
      'cusip?': type('string'),
      'interval?': IntervalEnumSchema,
      'exchange?': type('string'),
      'mic_code?': type('string'),
      'country?': type('string'),
      'volume_time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'type?': TypeEnumSchema,
      'format?': FormatEnumSchema,
      'delimiter?': type('string'),
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'eod?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'rolling_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'timezone?': type('string'),
    }),
  )
  .output(GetQuote200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

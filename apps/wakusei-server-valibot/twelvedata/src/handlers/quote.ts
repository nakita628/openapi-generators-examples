import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      symbol: v.optional(v.string()),
      figi: v.optional(v.string()),
      isin: v.optional(v.string()),
      cusip: v.optional(v.string()),
      interval: v.optional(IntervalEnumSchema),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      country: v.optional(v.string()),
      volume_time_period: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '9',
        ),
      ),
      type: v.optional(TypeEnumSchema),
      format: v.optional(FormatEnumSchema),
      delimiter: v.optional(v.optional(v.string(), ';')),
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
      eod: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      rolling_period: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '24',
        ),
      ),
      dp: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '5',
        ),
      ),
      timezone: v.optional(v.optional(v.string(), 'Exchange')),
    }),
  )
  .output(GetQuote200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

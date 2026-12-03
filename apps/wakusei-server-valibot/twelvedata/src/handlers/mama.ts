import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AdjustEnumSchema,
  FormatEnumSchema,
  GetTimeSeriesMama200ResponseSchema,
  IntervalEnumSchema,
  OrderEnumSchema,
  SeriesTypeEnumSchema,
  TypeEnumSchema,
} from '../components'

export const getMama = os
  .route({
    method: 'GET',
    path: '/mama',
    tags: ['technical_indicator'],
    summary: 'MESA adaptive moving average',
    description:
      'The MESA Adaptive Moving Average (MAMA) endpoint calculates a moving average that adjusts to the dominant market cycle, offering a balance between quick response to price changes and noise reduction. It returns data that includes the adaptive moving average values, which can be used to identify trends and potential reversal points.',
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
      series_type: v.optional(SeriesTypeEnumSchema),
      fast_limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0.5',
          ),
          v.metadata({ default: 0.5 }),
        ),
      ),
      slow_limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0.05',
          ),
          v.metadata({ default: 0.05 }),
        ),
      ),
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
  .output(GetTimeSeriesMama200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

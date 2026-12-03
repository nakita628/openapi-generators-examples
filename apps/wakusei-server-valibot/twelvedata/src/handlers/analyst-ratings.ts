import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GetAnalystRatingsLight200ResponseSchema,
  GetAnalystRatingsUsEquities200ResponseSchema,
  RatingChangeEnumSchema,
} from '../components'

export const getAnalystRatingsLight = os
  .route({
    method: 'GET',
    path: '/analyst_ratings/light',
    tags: ['analysis'],
    summary: 'Analyst ratings snapshot',
    description:
      'The analyst ratings snapshot endpoint provides a streamlined summary of ratings from analyst firms for both US and international markets. It delivers essential data on analyst recommendations, including buy, hold, and sell ratings, allowing users to quickly assess the general sentiment of analysts towards a particular stock.',
  })
  .input(
    v.object({
      symbol: v.optional(v.string()),
      figi: v.optional(v.string()),
      isin: v.optional(v.string()),
      cusip: v.optional(v.string()),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      rating_change: v.optional(RatingChangeEnumSchema),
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
      country: v.optional(v.string()),
    }),
  )
  .output(GetAnalystRatingsLight200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalystRatingsUsEquities = os
  .route({
    method: 'GET',
    path: '/analyst_ratings/us_equities',
    tags: ['analysis'],
    summary: 'Analyst ratings US equities',
    description:
      'The analyst ratings US equities endpoint provides detailed information on analyst ratings for U.S. stocks. It returns data on the latest ratings issued by various analyst firms, including the rating itself, the firm issuing the rating, and any changes in the rating. This endpoint is useful for users tracking analyst opinions on U.S. equities, allowing them to see how professional analysts view the potential performance of specific stocks.',
  })
  .input(
    v.object({
      symbol: v.optional(v.string()),
      figi: v.optional(v.string()),
      isin: v.optional(v.string()),
      cusip: v.optional(v.string()),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      rating_change: v.optional(RatingChangeEnumSchema),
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
    }),
  )
  .output(GetAnalystRatingsUsEquities200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

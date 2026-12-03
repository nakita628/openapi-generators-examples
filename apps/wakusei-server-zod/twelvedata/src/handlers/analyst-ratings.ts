import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      rating_change: RatingChangeEnumSchema.exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
      country: z.string().exactOptional(),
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      rating_change: RatingChangeEnumSchema.exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    }),
  )
  .output(GetAnalystRatingsUsEquities200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

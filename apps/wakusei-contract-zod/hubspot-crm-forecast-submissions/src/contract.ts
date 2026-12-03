import { oc } from '@orpc/contract'
import * as z from 'zod'
import { CollectionResponseForecastSubmissionEventForwardPagingSchema } from './components'

export const contract = {
  getForecastSubmissions202609Events: oc
    .route({
      method: 'GET',
      path: '/forecast-submissions/2026-09/events',
      tags: ['Basic'],
      summary: 'List events',
      description:
        'Retrieve a list of forecast submission events from your HubSpot account. This endpoint allows you to filter events by their occurrence date and paginate through results. Useful for tracking and analyzing forecast submissions over time.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .meta({ examples: [null] })
          .exactOptional(),
        occurredAfter: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        occurredBefore: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseForecastSubmissionEventForwardPagingSchema),
}

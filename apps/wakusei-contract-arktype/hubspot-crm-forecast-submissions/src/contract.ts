import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'after?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'occurredAfter?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'occurredBefore?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CollectionResponseForecastSubmissionEventForwardPagingSchema),
}

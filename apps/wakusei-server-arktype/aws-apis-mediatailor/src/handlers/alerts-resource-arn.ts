import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListAlertsResponseSchema } from '../components'

export const getAlertsResourceArn = os
  .route({
    method: 'GET',
    path: '/alerts#resourceArn',
    description:
      'Lists the alerts that are associated with a MediaTailor channel assembly resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string'),
      resourceArn: type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListAlertsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

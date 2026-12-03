import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionListMetricStreams = os
  .route({
    method: 'GET',
    path: '/#Action=ListMetricStreams',
    description: 'Returns a list of metric streams in this account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'NextToken?': type('string'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      Action: type("'ListMetricStreams'"),
      Version: type("'2010-08-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListMetricStreams = os
  .route({
    method: 'POST',
    path: '/#Action=ListMetricStreams',
    description: 'Returns a list of metric streams in this account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'ListMetricStreams'"),
      Version: type("'2010-08-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

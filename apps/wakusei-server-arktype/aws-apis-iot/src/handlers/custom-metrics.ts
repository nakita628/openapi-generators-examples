import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListCustomMetricsResponseSchema } from '../components'

export const getCustomMetrics = os
  .route({
    method: 'GET',
    path: '/custom-metrics',
    description:
      '<p> Lists your Device Defender detect custom metrics. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListCustomMetrics</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(ListCustomMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

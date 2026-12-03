import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListFleetMetricsResponseSchema } from '../components'

export const getFleetMetrics = os
  .route({
    method: 'GET',
    path: '/fleet-metrics',
    description:
      '<p>Lists all your fleet metrics. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListFleetMetrics</a> action.</p>',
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
  .output(ListFleetMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

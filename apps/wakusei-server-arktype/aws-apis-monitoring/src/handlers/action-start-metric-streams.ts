import { os } from '@orpc/server'
import { type } from 'arktype'
import { MetricStreamNameSchema } from '../components'

export const getActionStartMetricStreams = os
  .route({
    method: 'GET',
    path: '/#Action=StartMetricStreams',
    description: 'Starts the streaming of metrics for one or more of your metric streams.',
    successDescription: 'Success',
  })
  .input(
    type({
      Names: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(MetricStreamNameSchema).array(),
      ),
      Action: type("'StartMetricStreams'"),
      Version: type("'2010-08-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionStartMetricStreams = os
  .route({
    method: 'POST',
    path: '/#Action=StartMetricStreams',
    description: 'Starts the streaming of metrics for one or more of your metric streams.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'StartMetricStreams'"), Version: type("'2010-08-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

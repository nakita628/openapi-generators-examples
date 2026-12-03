import { os } from '@orpc/server'
import { type } from 'arktype'
import { MetricStreamNameSchema } from '../components'

export const getActionStopMetricStreams = os
  .route({
    method: 'GET',
    path: '/#Action=StopMetricStreams',
    description: 'Stops the streaming of metrics for one or more of your metric streams.',
    successDescription: 'Success',
  })
  .input(
    type({
      Names: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(MetricStreamNameSchema).array(),
      ),
      Action: type("'StopMetricStreams'"),
      Version: type("'2010-08-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionStopMetricStreams = os
  .route({
    method: 'POST',
    path: '/#Action=StopMetricStreams',
    description: 'Stops the streaming of metrics for one or more of your metric streams.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'StopMetricStreams'"), Version: type("'2010-08-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

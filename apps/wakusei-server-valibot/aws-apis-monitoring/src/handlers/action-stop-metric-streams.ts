import { os } from '@orpc/server'
import * as v from 'valibot'
import { MetricStreamNameSchema } from '../components'

export const getActionStopMetricStreams = os
  .route({
    method: 'GET',
    path: '/#Action=StopMetricStreams',
    description: 'Stops the streaming of metrics for one or more of your metric streams.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Names: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(MetricStreamNameSchema),
      ),
      Action: v.literal('StopMetricStreams'),
      Version: v.literal('2010-08-01'),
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
  .input(v.object({ Action: v.literal('StopMetricStreams'), Version: v.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

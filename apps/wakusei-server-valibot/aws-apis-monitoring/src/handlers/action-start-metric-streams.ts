import { os } from '@orpc/server'
import * as v from 'valibot'
import { MetricStreamNameSchema } from '../components'

export const getActionStartMetricStreams = os
  .route({
    method: 'GET',
    path: '/#Action=StartMetricStreams',
    description: 'Starts the streaming of metrics for one or more of your metric streams.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Names: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(MetricStreamNameSchema),
      ),
      Action: v.literal('StartMetricStreams'),
      Version: v.literal('2010-08-01'),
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
  .input(v.object({ Action: v.literal('StartMetricStreams'), Version: v.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

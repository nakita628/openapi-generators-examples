import { os } from '@orpc/server'
import * as z from 'zod'
import { MetricStreamNameSchema } from '../components'

export const getActionStartMetricStreams = os
  .route({
    method: 'GET',
    path: '/#Action=StartMetricStreams',
    description: 'Starts the streaming of metrics for one or more of your metric streams.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Names: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(MetricStreamNameSchema),
      ),
      Action: z.literal('StartMetricStreams'),
      Version: z.literal('2010-08-01'),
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
  .input(z.object({ Action: z.literal('StartMetricStreams'), Version: z.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

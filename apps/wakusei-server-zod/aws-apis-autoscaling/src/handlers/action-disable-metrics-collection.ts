import { os } from '@orpc/server'
import * as z from 'zod'
import { XmlStringMaxLen255Schema } from '../components'

export const getActionDisableMetricsCollection = os
  .route({
    method: 'GET',
    path: '/#Action=DisableMetricsCollection',
    description: 'Disables group metrics collection for the specified Auto Scaling group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AutoScalingGroupName: z.string().min(1).max(255),
      Metrics: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(XmlStringMaxLen255Schema),
        )
        .exactOptional(),
      Action: z.literal('DisableMetricsCollection'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisableMetricsCollection = os
  .route({
    method: 'POST',
    path: '/#Action=DisableMetricsCollection',
    description: 'Disables group metrics collection for the specified Auto Scaling group.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DisableMetricsCollection'), Version: z.literal('2011-01-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

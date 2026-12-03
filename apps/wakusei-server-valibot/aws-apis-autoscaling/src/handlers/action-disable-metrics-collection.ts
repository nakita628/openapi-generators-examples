import { os } from '@orpc/server'
import * as v from 'valibot'
import { XmlStringMaxLen255Schema } from '../components'

export const getActionDisableMetricsCollection = os
  .route({
    method: 'GET',
    path: '/#Action=DisableMetricsCollection',
    description: 'Disables group metrics collection for the specified Auto Scaling group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      Metrics: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(XmlStringMaxLen255Schema),
        ),
      ),
      Action: v.literal('DisableMetricsCollection'),
      Version: v.literal('2011-01-01'),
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
    v.object({ Action: v.literal('DisableMetricsCollection'), Version: v.literal('2011-01-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

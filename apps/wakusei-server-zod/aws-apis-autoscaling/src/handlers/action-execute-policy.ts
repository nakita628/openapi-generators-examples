import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionExecutePolicy = os
  .route({
    method: 'GET',
    path: '/#Action=ExecutePolicy',
    description:
      'Executes the specified policy. This can be useful for testing the design of your scaling policy.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AutoScalingGroupName: z.string().min(1).max(255).exactOptional(),
      PolicyName: z.string().min(1).max(1600),
      HonorCooldown: z.stringbool().exactOptional(),
      MetricValue: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      BreachThreshold: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      Action: z.literal('ExecutePolicy'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionExecutePolicy = os
  .route({
    method: 'POST',
    path: '/#Action=ExecutePolicy',
    description:
      'Executes the specified policy. This can be useful for testing the design of your scaling policy.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ExecutePolicy'), Version: z.literal('2011-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionExecutePolicy = os
  .route({
    method: 'GET',
    path: '/#Action=ExecutePolicy',
    description:
      'Executes the specified policy. This can be useful for testing the design of your scaling policy.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AutoScalingGroupName: v.optional(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      ),
      PolicyName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600)),
      HonorCooldown: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      MetricValue: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      BreachThreshold: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      Action: v.literal('ExecutePolicy'),
      Version: v.literal('2011-01-01'),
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
  .input(v.object({ Action: v.literal('ExecutePolicy'), Version: v.literal('2011-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

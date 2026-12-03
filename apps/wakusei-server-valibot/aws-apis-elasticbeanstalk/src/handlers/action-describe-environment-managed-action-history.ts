import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeEnvironmentManagedActionHistory = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEnvironmentManagedActionHistory',
    description: "Lists an environment's completed and failed managed actions.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      EnvironmentId: v.optional(v.string()),
      EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
      NextToken: v.optional(v.string()),
      MaxItems: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      Action: v.literal('DescribeEnvironmentManagedActionHistory'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeEnvironmentManagedActionHistory = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeEnvironmentManagedActionHistory',
    description: "Lists an environment's completed and failed managed actions.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxItems: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeEnvironmentManagedActionHistory'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

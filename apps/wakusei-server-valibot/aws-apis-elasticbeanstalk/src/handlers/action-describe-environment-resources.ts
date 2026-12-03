import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeEnvironmentResources = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEnvironmentResources',
    description: 'Returns AWS resources for this environment.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      EnvironmentId: v.optional(v.string()),
      EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
      Action: v.literal('DescribeEnvironmentResources'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeEnvironmentResources = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeEnvironmentResources',
    description: 'Returns AWS resources for this environment.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DescribeEnvironmentResources'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

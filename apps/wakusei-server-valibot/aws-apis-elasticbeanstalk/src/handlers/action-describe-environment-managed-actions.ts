import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeEnvironmentManagedActions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEnvironmentManagedActions',
    description: "Lists an environment's upcoming and in-progress managed actions.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      EnvironmentName: v.optional(v.string()),
      EnvironmentId: v.optional(v.string()),
      Status: v.optional(v.picklist(['Scheduled', 'Pending', 'Running', 'Unknown'])),
      Action: v.literal('DescribeEnvironmentManagedActions'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeEnvironmentManagedActions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeEnvironmentManagedActions',
    description: "Lists an environment's upcoming and in-progress managed actions.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DescribeEnvironmentManagedActions'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

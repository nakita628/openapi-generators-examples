import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeEnvironmentManagedActions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEnvironmentManagedActions',
    description: "Lists an environment's upcoming and in-progress managed actions.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      EnvironmentName: z.string().exactOptional(),
      EnvironmentId: z.string().exactOptional(),
      Status: z.enum(['Scheduled', 'Pending', 'Running', 'Unknown']).exactOptional(),
      Action: z.literal('DescribeEnvironmentManagedActions'),
      Version: z.literal('2010-12-01'),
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
    z.object({
      Action: z.literal('DescribeEnvironmentManagedActions'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

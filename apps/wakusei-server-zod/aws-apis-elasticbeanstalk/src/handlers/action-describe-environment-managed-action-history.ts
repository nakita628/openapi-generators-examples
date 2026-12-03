import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeEnvironmentManagedActionHistory = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEnvironmentManagedActionHistory',
    description: "Lists an environment's completed and failed managed actions.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      EnvironmentId: z.string().exactOptional(),
      EnvironmentName: z.string().min(4).max(40).exactOptional(),
      NextToken: z.string().exactOptional(),
      MaxItems: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      Action: z.literal('DescribeEnvironmentManagedActionHistory'),
      Version: z.literal('2010-12-01'),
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
    z.object({
      MaxItems: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeEnvironmentManagedActionHistory'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

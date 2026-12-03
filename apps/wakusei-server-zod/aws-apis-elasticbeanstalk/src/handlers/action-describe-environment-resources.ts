import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeEnvironmentResources = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEnvironmentResources',
    description: 'Returns AWS resources for this environment.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      EnvironmentId: z.string().exactOptional(),
      EnvironmentName: z.string().min(4).max(40).exactOptional(),
      Action: z.literal('DescribeEnvironmentResources'),
      Version: z.literal('2010-12-01'),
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
    z.object({
      Action: z.literal('DescribeEnvironmentResources'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

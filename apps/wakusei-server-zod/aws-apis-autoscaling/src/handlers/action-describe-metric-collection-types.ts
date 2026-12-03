import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeMetricCollectionTypes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeMetricCollectionTypes',
    description: 'Describes the available CloudWatch metrics for Amazon EC2 Auto Scaling.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DescribeMetricCollectionTypes'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeMetricCollectionTypes = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeMetricCollectionTypes',
    description: 'Describes the available CloudWatch metrics for Amazon EC2 Auto Scaling.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DescribeMetricCollectionTypes'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

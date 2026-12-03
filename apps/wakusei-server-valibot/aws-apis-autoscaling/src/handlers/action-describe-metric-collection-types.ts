import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeMetricCollectionTypes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeMetricCollectionTypes',
    description: 'Describes the available CloudWatch metrics for Amazon EC2 Auto Scaling.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DescribeMetricCollectionTypes'),
      Version: v.literal('2011-01-01'),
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
    v.object({
      Action: v.literal('DescribeMetricCollectionTypes'),
      Version: v.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

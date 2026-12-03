import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeMetricCollectionTypes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeMetricCollectionTypes',
    description: 'Describes the available CloudWatch metrics for Amazon EC2 Auto Scaling.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeMetricCollectionTypes'"), Version: type("'2011-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeMetricCollectionTypes = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeMetricCollectionTypes',
    description: 'Describes the available CloudWatch metrics for Amazon EC2 Auto Scaling.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeMetricCollectionTypes'"), Version: type("'2011-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

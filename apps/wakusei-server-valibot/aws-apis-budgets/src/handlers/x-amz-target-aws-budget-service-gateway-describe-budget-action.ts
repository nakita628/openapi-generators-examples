import { os } from '@orpc/server'
import {
  DescribeBudgetActionRequestSchema,
  DescribeBudgetActionResponseSchema,
} from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetAction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction',
    description: ' Describes a budget action detail. ',
    successDescription: 'Success',
  })
  .input(DescribeBudgetActionRequestSchema)
  .output(DescribeBudgetActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

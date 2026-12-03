import { os } from '@orpc/server'
import { CreateBudgetActionRequestSchema, CreateBudgetActionResponseSchema } from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayCreateBudgetAction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction',
    description: ' Creates a budget action. ',
    successDescription: 'Success',
  })
  .input(CreateBudgetActionRequestSchema)
  .output(CreateBudgetActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

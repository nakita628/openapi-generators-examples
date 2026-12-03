import { os } from '@orpc/server'
import { ExecuteBudgetActionRequestSchema, ExecuteBudgetActionResponseSchema } from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayExecuteBudgetAction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction',
    description: ' Executes a budget action. ',
    successDescription: 'Success',
  })
  .input(ExecuteBudgetActionRequestSchema)
  .output(ExecuteBudgetActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

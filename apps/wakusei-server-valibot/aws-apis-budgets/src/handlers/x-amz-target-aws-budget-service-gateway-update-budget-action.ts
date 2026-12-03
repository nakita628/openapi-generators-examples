import { os } from '@orpc/server'
import { UpdateBudgetActionRequestSchema, UpdateBudgetActionResponseSchema } from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayUpdateBudgetAction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction',
    description: ' Updates a budget action. ',
    successDescription: 'Success',
  })
  .input(UpdateBudgetActionRequestSchema)
  .output(UpdateBudgetActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

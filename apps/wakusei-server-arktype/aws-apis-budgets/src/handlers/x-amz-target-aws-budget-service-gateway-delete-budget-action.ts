import { os } from '@orpc/server'
import { DeleteBudgetActionRequestSchema, DeleteBudgetActionResponseSchema } from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayDeleteBudgetAction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction',
    description: ' Deletes a budget action. ',
    successDescription: 'Success',
  })
  .input(DeleteBudgetActionRequestSchema)
  .output(DeleteBudgetActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

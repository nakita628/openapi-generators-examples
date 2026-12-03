import { os } from '@orpc/server'
import { DeleteBudgetRequestSchema, DeleteBudgetResponseSchema } from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayDeleteBudget = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget',
    description:
      '<p>Deletes a budget. You can delete your budget at any time.</p> <important> <p>Deleting a budget also deletes the notifications and subscribers that are associated with that budget.</p> </important>',
    successDescription: 'Success',
  })
  .input(DeleteBudgetRequestSchema)
  .output(DeleteBudgetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

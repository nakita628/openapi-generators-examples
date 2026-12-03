import { os } from '@orpc/server'
import { DeleteOutcomeRequestSchema, DeleteOutcomeResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteOutcome = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteOutcome',
    description:
      '<p>Deletes an outcome.</p> <p>You cannot delete an outcome that is used in a rule version.</p> <p>When you delete an outcome, Amazon Fraud Detector permanently deletes that outcome and the data is no longer stored in Amazon Fraud Detector.</p>',
    successDescription: 'Success',
  })
  .input(DeleteOutcomeRequestSchema)
  .output(DeleteOutcomeResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

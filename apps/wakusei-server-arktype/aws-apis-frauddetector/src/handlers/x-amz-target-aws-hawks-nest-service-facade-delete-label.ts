import { os } from '@orpc/server'
import { DeleteLabelRequestSchema, DeleteLabelResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteLabel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteLabel',
    description:
      '<p>Deletes a label.</p> <p>You cannot delete labels that are included in an event type in Amazon Fraud Detector.</p> <p>You cannot delete a label assigned to an event ID. You must first delete the relevant event ID.</p> <p>When you delete a label, Amazon Fraud Detector permanently deletes that label and the data is no longer stored in Amazon Fraud Detector.</p>',
    successDescription: 'Success',
  })
  .input(DeleteLabelRequestSchema)
  .output(DeleteLabelResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

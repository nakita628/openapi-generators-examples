import { os } from '@orpc/server'
import { DeleteEntityTypeRequestSchema, DeleteEntityTypeResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteEntityType = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEntityType',
    description:
      '<p>Deletes an entity type.</p> <p>You cannot delete an entity type that is included in an event type.</p> <p>When you delete an entity type, Amazon Fraud Detector permanently deletes that entity type and the data is no longer stored in Amazon Fraud Detector.</p>',
    successDescription: 'Success',
  })
  .input(DeleteEntityTypeRequestSchema)
  .output(DeleteEntityTypeResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

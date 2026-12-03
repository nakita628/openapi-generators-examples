import { os } from '@orpc/server'
import { DeleteListRequestSchema, DeleteListResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteList = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteList',
    description:
      '<p> Deletes the list, provided it is not used in a rule. </p> <p> When you delete a list, Amazon Fraud Detector permanently deletes that list and the elements in the list.</p>',
    successDescription: 'Success',
  })
  .input(DeleteListRequestSchema)
  .output(DeleteListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { DeleteVariableRequestSchema, DeleteVariableResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteVariable = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteVariable',
    description:
      "<p>Deletes a variable.</p> <p>You can't delete variables that are included in an event type in Amazon Fraud Detector.</p> <p>Amazon Fraud Detector automatically deletes model output variables and SageMaker model output variables when you delete the model. You can't delete these variables manually.</p> <p>When you delete a variable, Amazon Fraud Detector permanently deletes that variable and the data is no longer stored in Amazon Fraud Detector.</p>",
    successDescription: 'Success',
  })
  .input(DeleteVariableRequestSchema)
  .output(DeleteVariableResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

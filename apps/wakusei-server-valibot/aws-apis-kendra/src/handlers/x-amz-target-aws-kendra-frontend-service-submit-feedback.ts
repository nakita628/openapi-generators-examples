import { os } from '@orpc/server'
import { SubmitFeedbackRequestSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceSubmitFeedback = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.SubmitFeedback',
    description:
      '<p>Enables you to provide feedback to Amazon Kendra to improve the performance of your index.</p> <p> <code>SubmitFeedback</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>',
    successDescription: 'Success',
  })
  .input(SubmitFeedbackRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

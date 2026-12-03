import { os } from '@orpc/server'
import { GetJobDetailsInputSchema, GetJobDetailsOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709GetJobDetails = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.GetJobDetails',
    description:
      '<p>Returns information about a job. Used for custom actions only.</p> <important> <p>When this API is called, CodePipeline returns temporary credentials for the S3 bucket used to store artifacts for the pipeline, if the action requires access to that S3 bucket for input or output artifacts. This API also returns any secret values defined for the action.</p> </important>',
    successDescription: 'Success',
  })
  .input(GetJobDetailsInputSchema)
  .output(GetJobDetailsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

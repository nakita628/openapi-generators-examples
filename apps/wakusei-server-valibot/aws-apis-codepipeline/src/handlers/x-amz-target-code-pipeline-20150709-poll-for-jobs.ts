import { os } from '@orpc/server'
import { PollForJobsInputSchema, PollForJobsOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709PollForJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.PollForJobs',
    description:
      '<p>Returns information about any jobs for CodePipeline to act on. <code>PollForJobs</code> is valid only for action types with "Custom" in the owner field. If the action type contains <code>AWS</code> or <code>ThirdParty</code> in the owner field, the <code>PollForJobs</code> action returns an error.</p> <important> <p>When this API is called, CodePipeline returns temporary credentials for the S3 bucket used to store artifacts for the pipeline, if the action requires access to that S3 bucket for input or output artifacts. This API also returns any secret values defined for the action.</p> </important>',
    successDescription: 'Success',
  })
  .input(PollForJobsInputSchema)
  .output(PollForJobsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { PollForThirdPartyJobsInputSchema, PollForThirdPartyJobsOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709PollForThirdPartyJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.PollForThirdPartyJobs',
    description:
      '<p>Determines whether there are any third party jobs for a job worker to act on. Used for partner actions only.</p> <important> <p>When this API is called, CodePipeline returns temporary credentials for the S3 bucket used to store artifacts for the pipeline, if the action requires access to that S3 bucket for input or output artifacts.</p> </important>',
    successDescription: 'Success',
  })
  .input(PollForThirdPartyJobsInputSchema)
  .output(PollForThirdPartyJobsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

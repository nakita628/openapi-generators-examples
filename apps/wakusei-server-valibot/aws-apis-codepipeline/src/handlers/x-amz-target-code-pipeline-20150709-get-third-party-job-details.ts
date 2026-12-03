import { os } from '@orpc/server'
import {
  GetThirdPartyJobDetailsInputSchema,
  GetThirdPartyJobDetailsOutputSchema,
} from '../components'

export const postXAmzTargetCodePipeline20150709GetThirdPartyJobDetails = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.GetThirdPartyJobDetails',
    description:
      '<p>Requests the details of a job for a third party action. Used for partner actions only.</p> <important> <p>When this API is called, CodePipeline returns temporary credentials for the S3 bucket used to store artifacts for the pipeline, if the action requires access to that S3 bucket for input or output artifacts. This API also returns any secret values defined for the action.</p> </important>',
    successDescription: 'Success',
  })
  .input(GetThirdPartyJobDetailsInputSchema)
  .output(GetThirdPartyJobDetailsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

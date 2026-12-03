import { os } from '@orpc/server'
import {
  AcknowledgeThirdPartyJobInputSchema,
  AcknowledgeThirdPartyJobOutputSchema,
} from '../components'

export const postXAmzTargetCodePipeline20150709AcknowledgeThirdPartyJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.AcknowledgeThirdPartyJob',
    description:
      'Confirms a job worker has received the specified job. Used for partner actions only.',
    successDescription: 'Success',
  })
  .input(AcknowledgeThirdPartyJobInputSchema)
  .output(AcknowledgeThirdPartyJobOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

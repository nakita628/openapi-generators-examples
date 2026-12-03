import { os } from '@orpc/server'
import { PutThirdPartyJobFailureResultInputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709PutThirdPartyJobFailureResult = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobFailureResult',
    description:
      'Represents the failure of a third party job as returned to the pipeline by a job worker. Used for partner actions only.',
    successDescription: 'Success',
  })
  .input(PutThirdPartyJobFailureResultInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

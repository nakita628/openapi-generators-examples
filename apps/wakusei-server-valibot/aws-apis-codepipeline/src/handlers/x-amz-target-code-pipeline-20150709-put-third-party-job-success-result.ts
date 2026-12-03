import { os } from '@orpc/server'
import { PutThirdPartyJobSuccessResultInputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResult = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobSuccessResult',
    description:
      'Represents the success of a third party job as returned to the pipeline by a job worker. Used for partner actions only.',
    successDescription: 'Success',
  })
  .input(PutThirdPartyJobSuccessResultInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

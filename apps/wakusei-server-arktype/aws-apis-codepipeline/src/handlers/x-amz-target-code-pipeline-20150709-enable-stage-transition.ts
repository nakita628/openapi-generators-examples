import { os } from '@orpc/server'
import { EnableStageTransitionInputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709EnableStageTransition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.EnableStageTransition',
    description: 'Enables artifacts in a pipeline to transition to a stage in a pipeline.',
    successDescription: 'Success',
  })
  .input(EnableStageTransitionInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { DisableStageTransitionInputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709DisableStageTransition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.DisableStageTransition',
    description:
      'Prevents artifacts in a pipeline from transitioning to the next stage in the pipeline.',
    successDescription: 'Success',
  })
  .input(DisableStageTransitionInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

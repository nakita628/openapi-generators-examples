import { os } from '@orpc/server'
import { DeletePipelineInputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709DeletePipeline = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.DeletePipeline',
    description: 'Deletes the specified pipeline.',
    successDescription: 'Success',
  })
  .input(DeletePipelineInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

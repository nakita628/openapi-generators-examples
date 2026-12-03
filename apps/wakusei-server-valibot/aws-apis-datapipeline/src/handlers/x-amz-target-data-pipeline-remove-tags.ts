import { os } from '@orpc/server'
import { RemoveTagsInputSchema, RemoveTagsOutputSchema } from '../components'

export const postXAmzTargetDataPipelineRemoveTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DataPipeline.RemoveTags',
    description: 'Removes existing tags from the specified pipeline.',
    successDescription: 'Success',
  })
  .input(RemoveTagsInputSchema)
  .output(RemoveTagsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

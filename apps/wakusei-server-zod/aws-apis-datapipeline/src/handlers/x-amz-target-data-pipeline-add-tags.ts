import { os } from '@orpc/server'
import { AddTagsInputSchema, AddTagsOutputSchema } from '../components'

export const postXAmzTargetDataPipelineAddTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DataPipeline.AddTags',
    description: 'Adds or modifies tags for the specified pipeline.',
    successDescription: 'Success',
  })
  .input(AddTagsInputSchema)
  .output(AddTagsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import { ListPipelinesOutputSchema } from '../components'

export const postXAmzTargetDataPipelineListPipelines = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DataPipeline.ListPipelines',
    description:
      'Lists the pipeline identifiers for all active pipelines that you have permission to access.',
    successDescription: 'Success',
  })
  .input(z.object({ marker: z.string().exactOptional() }))
  .output(ListPipelinesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

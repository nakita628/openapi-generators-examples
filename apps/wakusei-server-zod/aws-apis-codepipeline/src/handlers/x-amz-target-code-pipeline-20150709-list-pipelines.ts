import { os } from '@orpc/server'
import * as z from 'zod'
import { ListPipelinesOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709ListPipelines = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.ListPipelines',
    description: 'Gets a summary of all of the pipelines associated with your account.',
    successDescription: 'Success',
  })
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
  .output(ListPipelinesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

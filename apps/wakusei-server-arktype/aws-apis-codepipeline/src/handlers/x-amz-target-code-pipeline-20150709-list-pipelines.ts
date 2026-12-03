import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListPipelinesOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709ListPipelines = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.ListPipelines',
    description: 'Gets a summary of all of the pipelines associated with your account.',
    successDescription: 'Success',
  })
  .input(type({ 'maxResults?': type('string'), 'nextToken?': type('string') }))
  .output(ListPipelinesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

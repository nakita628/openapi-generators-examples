import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListTagsForResourceOutputSchema, ResourceArnSchema } from '../components'

export const postXAmzTargetCodePipeline20150709ListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.ListTagsForResource',
    description: 'Gets the set of key-value pairs (metadata) that are used to manage the resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      resourceArn: type(ResourceArnSchema).and(
        type('unknown').describe('The Amazon Resource Name (ARN) of the resource to get tags for.'),
      ),
    }),
  )
  .output(ListTagsForResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

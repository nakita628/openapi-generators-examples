import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTagsForResourceOutputSchema, ResourceArnSchema } from '../components'

export const postXAmzTargetCodePipeline20150709ListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.ListTagsForResource',
    description: 'Gets the set of key-value pairs (metadata) that are used to manage the resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      resourceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the resource to get tags for.'),
        ),
      ]),
    }),
  )
  .output(ListTagsForResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

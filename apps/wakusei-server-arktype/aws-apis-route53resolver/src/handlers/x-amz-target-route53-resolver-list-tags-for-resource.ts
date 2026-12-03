import { os } from '@orpc/server'
import { type } from 'arktype'
import { ArnSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.ListTagsForResource',
    description: 'Lists the tags that you associated with the specified resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ResourceArn: type(ArnSchema).and(
        type('unknown').describe(
          'The Amazon Resource Name (ARN) for the resource that you want to list tags for.',
        ),
      ),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'
import { ArnSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.ListTagsForResource',
    description: 'Lists the tags that you associated with the specified resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ResourceArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the resource that you want to list tags for.',
          ),
        ),
      ]),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

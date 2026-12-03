import { os } from '@orpc/server'
import * as z from 'zod'
import { ArnSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.ListTagsForResource',
    description: 'Lists the tags that you associated with the specified resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ResourceArn: z.intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the resource that you want to list tags for.',
          }),
      ),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTagsForResourceResponseSchema, TaggableResourceArnSchema } from '../components'

export const postXAmzTargetFmrsServiceListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.ListTagsForResource',
    description: 'Returns all the tags associated with an Amazon Web Services resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ResourceArn: v.intersect([
        TaggableResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the Amazon Resource Name (ARN) of the resource that you want tag information on.',
          ),
        ),
      ]),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

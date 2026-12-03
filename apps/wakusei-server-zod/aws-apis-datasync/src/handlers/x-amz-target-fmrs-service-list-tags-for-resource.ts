import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTagsForResourceResponseSchema, TaggableResourceArnSchema } from '../components'

export const postXAmzTargetFmrsServiceListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.ListTagsForResource',
    description: 'Returns all the tags associated with an Amazon Web Services resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ResourceArn: z.intersection(
        TaggableResourceArnSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the Amazon Resource Name (ARN) of the resource that you want tag information on.',
          }),
      ),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

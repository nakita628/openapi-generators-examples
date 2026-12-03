import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListTagsForResourceResponseSchema, TaggableResourceArnSchema } from '../components'

export const postXAmzTargetFmrsServiceListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.ListTagsForResource',
    description: 'Returns all the tags associated with an Amazon Web Services resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ResourceArn: type(TaggableResourceArnSchema).and(
        type('unknown').describe(
          'Specifies the Amazon Resource Name (ARN) of the resource that you want tag information on.',
        ),
      ),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

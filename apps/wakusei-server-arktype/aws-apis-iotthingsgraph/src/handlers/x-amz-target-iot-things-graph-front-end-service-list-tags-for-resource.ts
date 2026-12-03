import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListTagsForResourceResponseSchema, ResourceArnSchema } from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource',
    description: 'Lists all tags on an AWS IoT Things Graph resource.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      resourceArn: type(ResourceArnSchema).and(
        type('unknown').describe(
          'The Amazon Resource Name (ARN) of the resource whose tags are to be returned.',
        ),
      ),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

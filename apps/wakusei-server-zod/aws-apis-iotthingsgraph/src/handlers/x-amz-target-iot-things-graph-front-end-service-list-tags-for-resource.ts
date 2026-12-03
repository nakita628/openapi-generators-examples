import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      resourceArn: z.intersection(
        ResourceArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the resource whose tags are to be returned.',
          }),
      ),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

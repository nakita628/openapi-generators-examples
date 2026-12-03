import { os } from '@orpc/server'
import * as z from 'zod'
import { AmazonResourceNameSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.ListTagsForResource',
    description: 'List the tags for Config resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ResourceArn: z.intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. Currently, the supported resources are <code>ConfigRule</code>, <code>ConfigurationAggregator</code> and <code>AggregatorAuthorization</code>.',
          }),
      ),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

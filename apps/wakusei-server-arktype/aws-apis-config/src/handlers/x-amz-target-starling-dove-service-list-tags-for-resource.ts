import { os } from '@orpc/server'
import { type } from 'arktype'
import { AmazonResourceNameSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.ListTagsForResource',
    description: 'List the tags for Config resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      ResourceArn: type(AmazonResourceNameSchema).and(
        type('unknown').describe(
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. Currently, the supported resources are <code>ConfigRule</code>, <code>ConfigurationAggregator</code> and <code>AggregatorAuthorization</code>.',
        ),
      ),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

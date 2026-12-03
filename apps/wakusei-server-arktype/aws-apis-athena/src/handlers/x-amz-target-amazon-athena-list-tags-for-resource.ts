import { os } from '@orpc/server'
import { type } from 'arktype'
import { AmazonResourceNameSchema, ListTagsForResourceOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListTagsForResource',
    description: 'Lists the tags associated with an Athena resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ResourceARN: type(AmazonResourceNameSchema).and(
        type('unknown').describe('Lists the tags for the resource with the specified ARN.'),
      ),
    }),
  )
  .output(ListTagsForResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

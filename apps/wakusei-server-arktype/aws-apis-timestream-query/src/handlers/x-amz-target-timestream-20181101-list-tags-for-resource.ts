import { os } from '@orpc/server'
import { type } from 'arktype'
import { AmazonResourceNameSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetTimestream20181101ListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.ListTagsForResource',
    description: 'List all tags on a Timestream query resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ResourceARN: type(AmazonResourceNameSchema).and(
        type('unknown').describe(
          'The Timestream resource with tags to be listed. This value is an Amazon Resource Name (ARN).',
        ),
      ),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

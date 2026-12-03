import { os } from '@orpc/server'
import * as v from 'valibot'
import { AmazonResourceNameSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetTimestream20181101ListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.ListTagsForResource',
    description: 'List all tags on a Timestream query resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ResourceARN: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Timestream resource with tags to be listed. This value is an Amazon Resource Name (ARN).',
          ),
        ),
      ]),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

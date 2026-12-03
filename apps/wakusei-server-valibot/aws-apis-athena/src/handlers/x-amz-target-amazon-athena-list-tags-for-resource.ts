import { os } from '@orpc/server'
import * as v from 'valibot'
import { AmazonResourceNameSchema, ListTagsForResourceOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListTagsForResource',
    description: 'Lists the tags associated with an Athena resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ResourceARN: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('Lists the tags for the resource with the specified ARN.')),
      ]),
    }),
  )
  .output(ListTagsForResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

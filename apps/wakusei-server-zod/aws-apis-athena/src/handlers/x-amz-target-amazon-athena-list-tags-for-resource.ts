import { os } from '@orpc/server'
import * as z from 'zod'
import { AmazonResourceNameSchema, ListTagsForResourceOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListTagsForResource',
    description: 'Lists the tags associated with an Athena resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ResourceARN: z.intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'Lists the tags for the resource with the specified ARN.' }),
      ),
    }),
  )
  .output(ListTagsForResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

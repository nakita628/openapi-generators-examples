import { os } from '@orpc/server'
import { DescribeTagsInputSchema, DescribeTagsOutputSchema } from '../components'

export const postXAmzTargetAmazonML20141212DescribeTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonML_20141212.DescribeTags',
    description: 'Describes one or more of the tags for your Amazon ML object.',
    successDescription: 'Success',
  })
  .input(DescribeTagsInputSchema)
  .output(DescribeTagsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { DescribeTagOptionInputSchema, DescribeTagOptionOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDescribeTagOption = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption',
    description: 'Gets information about the specified TagOption.',
    successDescription: 'Success',
  })
  .input(DescribeTagOptionInputSchema)
  .output(DescribeTagOptionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

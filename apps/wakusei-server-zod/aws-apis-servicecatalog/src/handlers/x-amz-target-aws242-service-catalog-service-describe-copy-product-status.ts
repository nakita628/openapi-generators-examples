import { os } from '@orpc/server'
import {
  DescribeCopyProductStatusInputSchema,
  DescribeCopyProductStatusOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDescribeCopyProductStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus',
    description: 'Gets the status of the specified copy product operation.',
    successDescription: 'Success',
  })
  .input(DescribeCopyProductStatusInputSchema)
  .output(DescribeCopyProductStatusOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

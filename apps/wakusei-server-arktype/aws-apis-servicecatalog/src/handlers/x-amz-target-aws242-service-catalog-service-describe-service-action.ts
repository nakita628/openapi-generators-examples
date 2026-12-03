import { os } from '@orpc/server'
import { DescribeServiceActionInputSchema, DescribeServiceActionOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDescribeServiceAction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction',
    description: 'Describes a self-service action.',
    successDescription: 'Success',
  })
  .input(DescribeServiceActionInputSchema)
  .output(DescribeServiceActionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { DescribeConstraintInputSchema, DescribeConstraintOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDescribeConstraint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint',
    description: 'Gets information about the specified constraint.',
    successDescription: 'Success',
  })
  .input(DescribeConstraintInputSchema)
  .output(DescribeConstraintOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

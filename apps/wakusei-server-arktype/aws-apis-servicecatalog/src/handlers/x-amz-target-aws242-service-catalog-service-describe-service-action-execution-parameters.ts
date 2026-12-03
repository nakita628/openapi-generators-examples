import { os } from '@orpc/server'
import {
  DescribeServiceActionExecutionParametersInputSchema,
  DescribeServiceActionExecutionParametersOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionExecutionParameters = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters',
    description:
      'Finds the default parameters for a specific self-service action on a specific provisioned product and returns a map of the results to the user.',
    successDescription: 'Success',
  })
  .input(DescribeServiceActionExecutionParametersInputSchema)
  .output(DescribeServiceActionExecutionParametersOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

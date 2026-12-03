import { os } from '@orpc/server'
import {
  DescribeProvisioningArtifactInputSchema,
  DescribeProvisioningArtifactOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningArtifact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact',
    description:
      'Gets information about the specified provisioning artifact (also known as a version) for the specified product.',
    successDescription: 'Success',
  })
  .input(DescribeProvisioningArtifactInputSchema)
  .output(DescribeProvisioningArtifactOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import {
  ListProvisioningArtifactsInputSchema,
  ListProvisioningArtifactsOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifacts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts',
    description:
      'Lists all provisioning artifacts (also known as versions) for the specified product.',
    successDescription: 'Success',
  })
  .input(ListProvisioningArtifactsInputSchema)
  .output(ListProvisioningArtifactsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

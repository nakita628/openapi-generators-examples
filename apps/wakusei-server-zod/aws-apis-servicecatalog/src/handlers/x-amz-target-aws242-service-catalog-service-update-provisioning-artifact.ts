import { os } from '@orpc/server'
import {
  UpdateProvisioningArtifactInputSchema,
  UpdateProvisioningArtifactOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact',
    description:
      '<p>Updates the specified provisioning artifact (also known as a version) for the specified product.</p> <p>You cannot update a provisioning artifact for a product that was shared with you.</p>',
    successDescription: 'Success',
  })
  .input(UpdateProvisioningArtifactInputSchema)
  .output(UpdateProvisioningArtifactOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

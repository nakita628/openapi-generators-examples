import { os } from '@orpc/server'
import {
  DeleteProvisioningArtifactInputSchema,
  DeleteProvisioningArtifactOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDeleteProvisioningArtifact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact',
    description:
      '<p>Deletes the specified provisioning artifact (also known as a version) for the specified product.</p> <p>You cannot delete a provisioning artifact associated with a product that was shared with you. You cannot delete the last provisioning artifact for a product, because a product must have at least one provisioning artifact.</p>',
    successDescription: 'Success',
  })
  .input(DeleteProvisioningArtifactInputSchema)
  .output(DeleteProvisioningArtifactOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

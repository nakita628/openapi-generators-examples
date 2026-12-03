import { os } from '@orpc/server'
import {
  CreateProvisioningArtifactInputSchema,
  CreateProvisioningArtifactOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceCreateProvisioningArtifact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact',
    description:
      '<p>Creates a provisioning artifact (also known as a version) for the specified product.</p> <p>You cannot create a provisioning artifact for a product that was shared with you.</p> <p>The user or role that performs this operation must have the <code>cloudformation:GetTemplate</code> IAM policy permission. This policy permission is required when using the <code>ImportFromPhysicalId</code> template source in the information data section.</p>',
    successDescription: 'Success',
  })
  .input(CreateProvisioningArtifactInputSchema)
  .output(CreateProvisioningArtifactOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

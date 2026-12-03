import { os } from '@orpc/server'
import {
  AssociateServiceActionWithProvisioningArtifactInputSchema,
  AssociateServiceActionWithProvisioningArtifactOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifact =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact',
      description: 'Associates a self-service action with a provisioning artifact.',
      successDescription: 'Success',
    })
    .input(AssociateServiceActionWithProvisioningArtifactInputSchema)
    .output(AssociateServiceActionWithProvisioningArtifactOutputSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import {
  BatchAssociateServiceActionWithProvisioningArtifactInputSchema,
  BatchAssociateServiceActionWithProvisioningArtifactOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifact =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact',
      description: 'Associates multiple self-service actions with provisioning artifacts.',
      successDescription: 'Success',
    })
    .input(BatchAssociateServiceActionWithProvisioningArtifactInputSchema)
    .output(BatchAssociateServiceActionWithProvisioningArtifactOutputSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

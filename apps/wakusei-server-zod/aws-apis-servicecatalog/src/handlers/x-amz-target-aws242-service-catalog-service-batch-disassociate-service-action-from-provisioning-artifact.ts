import { os } from '@orpc/server'
import {
  BatchDisassociateServiceActionFromProvisioningArtifactInputSchema,
  BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifact =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact',
      description:
        'Disassociates a batch of self-service actions from the specified provisioning artifact.',
      successDescription: 'Success',
    })
    .input(BatchDisassociateServiceActionFromProvisioningArtifactInputSchema)
    .output(BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

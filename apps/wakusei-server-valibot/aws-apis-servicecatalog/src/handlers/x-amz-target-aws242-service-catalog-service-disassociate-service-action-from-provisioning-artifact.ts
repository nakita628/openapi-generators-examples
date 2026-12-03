import { os } from '@orpc/server'
import {
  DisassociateServiceActionFromProvisioningArtifactInputSchema,
  DisassociateServiceActionFromProvisioningArtifactOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifact =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact',
      description:
        'Disassociates the specified self-service action association from the specified provisioning artifact.',
      successDescription: 'Success',
    })
    .input(DisassociateServiceActionFromProvisioningArtifactInputSchema)
    .output(DisassociateServiceActionFromProvisioningArtifactOutputSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

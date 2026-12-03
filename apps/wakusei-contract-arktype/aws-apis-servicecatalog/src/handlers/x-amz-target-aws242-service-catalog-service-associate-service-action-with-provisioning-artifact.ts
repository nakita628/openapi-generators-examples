import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifact =
  os.postXAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifact.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifact =
  os.postXAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifact.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

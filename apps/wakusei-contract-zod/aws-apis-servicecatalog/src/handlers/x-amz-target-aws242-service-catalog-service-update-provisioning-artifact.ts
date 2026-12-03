import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifact =
  os.postXAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifact.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

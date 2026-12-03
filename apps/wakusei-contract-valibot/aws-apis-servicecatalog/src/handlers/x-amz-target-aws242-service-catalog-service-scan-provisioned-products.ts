import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceScanProvisionedProducts =
  os.postXAmzTargetAWS242ServiceCatalogServiceScanProvisionedProducts.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

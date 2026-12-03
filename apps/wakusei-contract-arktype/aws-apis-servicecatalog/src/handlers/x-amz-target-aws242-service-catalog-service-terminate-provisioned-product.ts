import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProduct =
  os.postXAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProduct.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

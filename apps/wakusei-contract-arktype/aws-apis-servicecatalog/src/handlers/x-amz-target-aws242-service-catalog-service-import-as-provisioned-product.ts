import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceImportAsProvisionedProduct =
  os.postXAmzTargetAWS242ServiceCatalogServiceImportAsProvisionedProduct.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

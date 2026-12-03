import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceAction =
  os.postXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceAction.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

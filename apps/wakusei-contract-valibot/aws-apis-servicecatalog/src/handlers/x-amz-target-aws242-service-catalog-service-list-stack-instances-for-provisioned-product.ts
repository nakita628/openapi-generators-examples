import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProduct =
  os.postXAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProduct.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

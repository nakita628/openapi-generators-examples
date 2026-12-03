import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceCreateProvisionedProductPlan =
  os.postXAmzTargetAWS242ServiceCatalogServiceCreateProvisionedProductPlan.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlan =
  os.postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlan.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

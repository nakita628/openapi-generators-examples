import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningParameters =
  os.postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningParameters.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

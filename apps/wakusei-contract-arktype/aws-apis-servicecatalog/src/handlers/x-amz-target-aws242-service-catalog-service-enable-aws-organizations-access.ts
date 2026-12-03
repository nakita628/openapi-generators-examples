import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceEnableAWSOrganizationsAccess =
  os.postXAmzTargetAWS242ServiceCatalogServiceEnableAWSOrganizationsAccess.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

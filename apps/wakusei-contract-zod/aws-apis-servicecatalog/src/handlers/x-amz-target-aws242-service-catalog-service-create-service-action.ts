import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceCreateServiceAction =
  os.postXAmzTargetAWS242ServiceCatalogServiceCreateServiceAction.handler(async ({ input }) => { throw new Error('Not implemented') })

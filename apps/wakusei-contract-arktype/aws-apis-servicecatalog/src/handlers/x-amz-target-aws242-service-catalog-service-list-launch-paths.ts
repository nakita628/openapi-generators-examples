import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceListLaunchPaths =
  os.postXAmzTargetAWS242ServiceCatalogServiceListLaunchPaths.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceCreatePortfolio =
  os.postXAmzTargetAWS242ServiceCatalogServiceCreatePortfolio.handler(async ({ input }) => { throw new Error('Not implemented') })

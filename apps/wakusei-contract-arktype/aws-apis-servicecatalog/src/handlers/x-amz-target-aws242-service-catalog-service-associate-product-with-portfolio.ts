import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolio =
  os.postXAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolio.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

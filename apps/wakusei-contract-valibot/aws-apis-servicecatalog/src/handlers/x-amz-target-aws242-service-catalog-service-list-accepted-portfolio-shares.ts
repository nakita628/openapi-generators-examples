import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceListAcceptedPortfolioShares =
  os.postXAmzTargetAWS242ServiceCatalogServiceListAcceptedPortfolioShares.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

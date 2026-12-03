import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceListPrincipalsForPortfolio =
  os.postXAmzTargetAWS242ServiceCatalogServiceListPrincipalsForPortfolio.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

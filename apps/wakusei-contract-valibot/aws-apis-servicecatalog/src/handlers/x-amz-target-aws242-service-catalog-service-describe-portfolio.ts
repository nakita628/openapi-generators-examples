import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWS242ServiceCatalogServiceDescribePortfolio =
  os.postXAmzTargetAWS242ServiceCatalogServiceDescribePortfolio.handler(async ({ input }) => { throw new Error('Not implemented') })

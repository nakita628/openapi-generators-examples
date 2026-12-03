import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSet =
  os.postXAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSet.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

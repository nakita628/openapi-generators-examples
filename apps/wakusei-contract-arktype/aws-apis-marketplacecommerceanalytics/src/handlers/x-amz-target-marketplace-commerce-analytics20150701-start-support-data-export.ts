import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExport =
  os.postXAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExport.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

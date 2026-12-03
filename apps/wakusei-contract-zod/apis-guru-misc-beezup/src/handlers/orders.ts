import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOrdersV3BatchesChangeOrders = os.postOrdersV3BatchesChangeOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrdersV3BatchesChangeOrdersChangeOrderType =
  os.postOrdersV3BatchesChangeOrdersChangeOrderType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrdersV3BatchesClearMerchantOrderInfos =
  os.postOrdersV3BatchesClearMerchantOrderInfos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrdersV3BatchesSetMerchantOrderInfos =
  os.postOrdersV3BatchesSetMerchantOrderInfos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrdersV3Harvest = os.postOrdersV3Harvest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrdersV3ListFull = os.postOrdersV3ListFull.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrdersV3ListLight = os.postOrdersV3ListLight.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrdersV3LovOrderManagementReadyMarketplaceBusinessCode =
  os.getOrdersV3LovOrderManagementReadyMarketplaceBusinessCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrdersV3Status = os.getOrdersV3Status.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrdersV3MarketplaceTechnicalCodeAccountIdHarvest =
  os.postOrdersV3MarketplaceTechnicalCodeAccountIdHarvest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderId =
  os.getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfo =
  os.postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfo.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvest =
  os.postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvest.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistory =
  os.getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistory.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUID =
  os.getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUID.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfo =
  os.postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfo.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderType =
  os.postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderType.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPriceSheet = os.postPriceSheet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPriceSheetAllPagePageSize = os.getPriceSheetAllPagePageSize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPriceSheetContext = os.postPriceSheetContext.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPriceSheetSkuId = os.getPriceSheetSkuId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePriceSheetSkuId = os.deletePriceSheetSkuId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPriceSheetSkuIdTradePolicy = os.getPriceSheetSkuIdTradePolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

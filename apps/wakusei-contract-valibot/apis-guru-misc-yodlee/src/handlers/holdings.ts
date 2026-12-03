import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHoldings = os.getHoldings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHoldingsAssetClassificationList = os.getHoldingsAssetClassificationList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getHoldingsHoldingTypeList = os.getHoldingsHoldingTypeList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getHoldingsSecurities = os.getHoldingsSecurities.handler(async ({ input }) => { throw new Error('Not implemented') })

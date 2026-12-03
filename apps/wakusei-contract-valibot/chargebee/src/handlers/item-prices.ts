import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getItemPricesItemPriceId = os.getItemPricesItemPriceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postItemPricesItemPriceId = os.postItemPricesItemPriceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postItemPricesItemPriceIdDelete = os.postItemPricesItemPriceIdDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getItemPricesItemPriceIdApplicableItemPrices =
  os.getItemPricesItemPriceIdApplicableItemPrices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getItemPricesItemPriceIdApplicableItems =
  os.getItemPricesItemPriceIdApplicableItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getItemPrices = os.getItemPrices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postItemPrices = os.postItemPrices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postItemPricesItemPriceIdDifferentialPrices =
  os.postItemPricesItemPriceIdDifferentialPrices.handler(async ({ input }) => { throw new Error('Not implemented') })

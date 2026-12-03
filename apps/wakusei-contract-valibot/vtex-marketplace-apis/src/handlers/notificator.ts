import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postNotificatorSellerIdChangenotificationSkuIdInventory =
  os.postNotificatorSellerIdChangenotificationSkuIdInventory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNotificatorSellerIdChangenotificationSkuIdPrice =
  os.postNotificatorSellerIdChangenotificationSkuIdPrice.handler(async ({ input }) => { throw new Error('Not implemented') })

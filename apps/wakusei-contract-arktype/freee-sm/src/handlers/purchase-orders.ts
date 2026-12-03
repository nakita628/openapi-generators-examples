import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPurchaseOrders = os.getPurchaseOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPurchaseOrders = os.postPurchaseOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPurchaseOrdersId = os.getPurchaseOrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPurchaseOrdersId = os.patchPurchaseOrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPurchaseOrdersIdCancellation = os.postPurchaseOrdersIdCancellation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

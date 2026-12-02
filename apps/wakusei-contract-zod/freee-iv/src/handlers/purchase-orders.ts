import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPurchaseOrders = os.getPurchaseOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPurchaseOrders = os.postPurchaseOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPurchaseOrdersTemplates = os.getPurchaseOrdersTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPurchaseOrdersId = os.getPurchaseOrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPurchaseOrdersId = os.putPurchaseOrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPurchaseOrdersIdCancel = os.putPurchaseOrdersIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPurchaseOrdersIdUncancel = os.putPurchaseOrdersIdUncancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrders = os.getOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrders = os.postOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrdersImportOrder = os.postOrdersImportOrder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrdersOrderIdAssignOrderNumber = os.postOrdersOrderIdAssignOrderNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrdersOrderIdResend = os.postOrdersOrderIdResend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrdersOrderIdReopen = os.postOrdersOrderIdReopen.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrdersOrderIdCancel = os.postOrdersOrderIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrdersOrderId = os.getOrdersOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrdersOrderId = os.postOrdersOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrdersOrderIdDelete = os.postOrdersOrderIdDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrdersOrderIdCreateRefundableCreditNote =
  os.postOrdersOrderIdCreateRefundableCreditNote.handler(async ({ input }) => { throw new Error('Not implemented') })

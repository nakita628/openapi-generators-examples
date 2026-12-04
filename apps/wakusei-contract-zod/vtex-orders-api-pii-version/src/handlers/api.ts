import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postApiOrdersExtendsearchOrders = os.postApiOrdersExtendsearchOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiOrdersPvtDocumentOrderId = os.getApiOrdersPvtDocumentOrderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiOrdersPvtDocumentOrderIdActionsStartHandling =
  os.postApiOrdersPvtDocumentOrderIdActionsStartHandling.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiOrdersPvtDocumentOrderIdCancel =
  os.postApiOrdersPvtDocumentOrderIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiOrdersPvtDocumentOrderIdInvoices =
  os.postApiOrdersPvtDocumentOrderIdInvoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiOrdersPvtDocumentOrderIdPaymentPaymentIdNotifyPayment =
  os.postApiOrdersPvtDocumentOrderIdPaymentPaymentIdNotifyPayment.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPurchaseOrders = os.getPurchaseOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPurchaseOrders = os.postPurchaseOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPurchaseOrders = os.putPurchaseOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPurchaseOrdersPurchaseOrderIDPdf = os.getPurchaseOrdersPurchaseOrderIDPdf.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPurchaseOrdersPurchaseOrderID = os.getPurchaseOrdersPurchaseOrderID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPurchaseOrdersPurchaseOrderID = os.postPurchaseOrdersPurchaseOrderID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPurchaseOrdersPurchaseOrderNumber = os.getPurchaseOrdersPurchaseOrderNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPurchaseOrdersPurchaseOrderIDHistory =
  os.getPurchaseOrdersPurchaseOrderIDHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPurchaseOrdersPurchaseOrderIDHistory =
  os.putPurchaseOrdersPurchaseOrderIDHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPurchaseOrdersPurchaseOrderIDAttachments =
  os.getPurchaseOrdersPurchaseOrderIDAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentID =
  os.getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPurchaseOrdersPurchaseOrderIDAttachmentsFileName =
  os.getPurchaseOrdersPurchaseOrderIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPurchaseOrdersPurchaseOrderIDAttachmentsFileName =
  os.postPurchaseOrdersPurchaseOrderIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPurchaseOrdersPurchaseOrderIDAttachmentsFileName =
  os.putPurchaseOrdersPurchaseOrderIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })

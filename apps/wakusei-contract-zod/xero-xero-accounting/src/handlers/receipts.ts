import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReceipts = os.getReceipts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putReceipts = os.putReceipts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReceiptsReceiptID = os.getReceiptsReceiptID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReceiptsReceiptID = os.postReceiptsReceiptID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReceiptsReceiptIDAttachments = os.getReceiptsReceiptIDAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReceiptsReceiptIDAttachmentsAttachmentID =
  os.getReceiptsReceiptIDAttachmentsAttachmentID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReceiptsReceiptIDAttachmentsFileName =
  os.getReceiptsReceiptIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReceiptsReceiptIDAttachmentsFileName =
  os.postReceiptsReceiptIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putReceiptsReceiptIDAttachmentsFileName =
  os.putReceiptsReceiptIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReceiptsReceiptIDHistory = os.getReceiptsReceiptIDHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putReceiptsReceiptIDHistory = os.putReceiptsReceiptIDHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

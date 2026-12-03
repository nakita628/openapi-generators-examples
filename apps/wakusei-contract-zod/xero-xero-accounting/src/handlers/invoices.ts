import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInvoices = os.getInvoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvoices = os.postInvoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putInvoices = os.putInvoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInvoicesInvoiceID = os.getInvoicesInvoiceID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvoicesInvoiceID = os.postInvoicesInvoiceID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInvoicesInvoiceIDPdf = os.getInvoicesInvoiceIDPdf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInvoicesInvoiceIDAttachments = os.getInvoicesInvoiceIDAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInvoicesInvoiceIDAttachmentsAttachmentID =
  os.getInvoicesInvoiceIDAttachmentsAttachmentID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInvoicesInvoiceIDAttachmentsFileName =
  os.getInvoicesInvoiceIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvoicesInvoiceIDAttachmentsFileName =
  os.postInvoicesInvoiceIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putInvoicesInvoiceIDAttachmentsFileName =
  os.putInvoicesInvoiceIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInvoicesInvoiceIDOnlineInvoice = os.getInvoicesInvoiceIDOnlineInvoice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInvoicesInvoiceIDEmail = os.postInvoicesInvoiceIDEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInvoicesInvoiceIDHistory = os.getInvoicesInvoiceIDHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putInvoicesInvoiceIDHistory = os.putInvoicesInvoiceIDHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

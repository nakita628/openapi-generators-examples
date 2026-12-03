import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2InvoicingInvoices = os.getV2InvoicingInvoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2InvoicingInvoices = os.postV2InvoicingInvoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2InvoicingInvoicesInvoiceIdSend = os.postV2InvoicingInvoicesInvoiceIdSend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2InvoicingInvoicesInvoiceIdRemind =
  os.postV2InvoicingInvoicesInvoiceIdRemind.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2InvoicingInvoicesInvoiceIdCancel =
  os.postV2InvoicingInvoicesInvoiceIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2InvoicingInvoicesInvoiceIdPayments =
  os.postV2InvoicingInvoicesInvoiceIdPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2InvoicingInvoicesInvoiceIdPaymentsTransactionId =
  os.deleteV2InvoicingInvoicesInvoiceIdPaymentsTransactionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2InvoicingInvoicesInvoiceIdRefunds =
  os.postV2InvoicingInvoicesInvoiceIdRefunds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2InvoicingInvoicesInvoiceIdRefundsTransactionId =
  os.deleteV2InvoicingInvoicesInvoiceIdRefundsTransactionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2InvoicingInvoicesInvoiceIdGenerateQrCode =
  os.postV2InvoicingInvoicesInvoiceIdGenerateQrCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2InvoicingGenerateNextInvoiceNumber =
  os.postV2InvoicingGenerateNextInvoiceNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2InvoicingInvoicesInvoiceId = os.getV2InvoicingInvoicesInvoiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2InvoicingInvoicesInvoiceId = os.putV2InvoicingInvoicesInvoiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2InvoicingInvoicesInvoiceId = os.deleteV2InvoicingInvoicesInvoiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2InvoicingSearchInvoices = os.postV2InvoicingSearchInvoices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2InvoicingTemplates = os.getV2InvoicingTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2InvoicingTemplates = os.postV2InvoicingTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2InvoicingTemplatesTemplateId = os.getV2InvoicingTemplatesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2InvoicingTemplatesTemplateId = os.putV2InvoicingTemplatesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2InvoicingTemplatesTemplateId = os.deleteV2InvoicingTemplatesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2InvoicingAccountingSyncMerchantConnections =
  os.getV2InvoicingAccountingSyncMerchantConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2InvoicingAccountingSyncInvoicesIdConnections =
  os.getV2InvoicingAccountingSyncInvoicesIdConnections.handler(async ({ input }) => { throw new Error('Not implemented') })

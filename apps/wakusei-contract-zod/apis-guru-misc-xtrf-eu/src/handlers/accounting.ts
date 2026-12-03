import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountingCustomersInvoices = os.getAccountingCustomersInvoices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountingCustomersInvoices = os.postAccountingCustomersInvoices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountingCustomersInvoicesDocuments =
  os.postAccountingCustomersInvoicesDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountingCustomersInvoicesIds = os.getAccountingCustomersInvoicesIds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountingCustomersInvoicesSendReminders =
  os.postAccountingCustomersInvoicesSendReminders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountingCustomersInvoicesInvoiceId =
  os.getAccountingCustomersInvoicesInvoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountingCustomersInvoicesInvoiceId =
  os.deleteAccountingCustomersInvoicesInvoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountingCustomersInvoicesInvoiceIdDates =
  os.getAccountingCustomersInvoicesInvoiceIdDates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountingCustomersInvoicesInvoiceIdDocument =
  os.getAccountingCustomersInvoicesInvoiceIdDocument.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountingCustomersInvoicesInvoiceIdDuplicate =
  os.postAccountingCustomersInvoicesInvoiceIdDuplicate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountingCustomersInvoicesInvoiceIdDuplicateProForma =
  os.postAccountingCustomersInvoicesInvoiceIdDuplicateProForma.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountingCustomersInvoicesInvoiceIdPaymentTerms =
  os.getAccountingCustomersInvoicesInvoiceIdPaymentTerms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountingCustomersInvoicesInvoiceIdPayments =
  os.getAccountingCustomersInvoicesInvoiceIdPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountingCustomersInvoicesInvoiceIdPayments =
  os.postAccountingCustomersInvoicesInvoiceIdPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountingCustomersInvoicesInvoiceIdSendReminder =
  os.postAccountingCustomersInvoicesInvoiceIdSendReminder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountingCustomersPaymentsPaymentId =
  os.deleteAccountingCustomersPaymentsPaymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountingProvidersInvoices = os.getAccountingProvidersInvoices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountingProvidersInvoices = os.postAccountingProvidersInvoices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountingProvidersInvoicesIds = os.getAccountingProvidersInvoicesIds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountingProvidersInvoicesInvoiceId =
  os.getAccountingProvidersInvoicesInvoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountingProvidersInvoicesInvoiceId =
  os.deleteAccountingProvidersInvoicesInvoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountingProvidersInvoicesInvoiceIdDocument =
  os.getAccountingProvidersInvoicesInvoiceIdDocument.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountingProvidersInvoicesInvoiceIdPayments =
  os.getAccountingProvidersInvoicesInvoiceIdPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountingProvidersInvoicesInvoiceIdPayments =
  os.postAccountingProvidersInvoicesInvoiceIdPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountingProvidersInvoicesInvoiceIdSend =
  os.postAccountingProvidersInvoicesInvoiceIdSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountingProvidersInvoicesInvoiceIdStatus =
  os.postAccountingProvidersInvoicesInvoiceIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountingProvidersPaymentsPaymentId =
  os.deleteAccountingProvidersPaymentsPaymentId.handler(async ({ input }) => { throw new Error('Not implemented') })

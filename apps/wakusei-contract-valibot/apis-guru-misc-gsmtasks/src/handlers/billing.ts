import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBillingCustomers = os.getBillingCustomers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBillingCustomers = os.postBillingCustomers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillingCustomersId = os.getBillingCustomersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBillingCustomersId = os.putBillingCustomersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchBillingCustomersId = os.patchBillingCustomersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillingCustomersIdClientToken = os.getBillingCustomersIdClientToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBillingInvoices = os.getBillingInvoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillingInvoicesId = os.getBillingInvoicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBillingInvoicesId = os.putBillingInvoicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchBillingInvoicesId = os.patchBillingInvoicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBillingInvoicesIdMarkAsPaid = os.postBillingInvoicesIdMarkAsPaid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBillingStripePayments = os.getBillingStripePayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillingStripePaymentsId = os.getBillingStripePaymentsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBillingTransactions = os.getBillingTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillingTransactionsId = os.getBillingTransactionsId.handler(async ({ input }) => { throw new Error('Not implemented') })

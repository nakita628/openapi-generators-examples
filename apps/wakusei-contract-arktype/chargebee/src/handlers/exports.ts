import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postExportsCustomers = os.postExportsCustomers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportsAttachedItems = os.postExportsAttachedItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportsTransactions = os.postExportsTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportsRamps = os.postExportsRamps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportsDifferentialPrices = os.postExportsDifferentialPrices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postExportsItemFamilies = os.postExportsItemFamilies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportsInvoices = os.postExportsInvoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExportsExportId = os.getExportsExportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportsPriceVariants = os.postExportsPriceVariants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportsItems = os.postExportsItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportsDeferredRevenue = os.postExportsDeferredRevenue.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postExportsRevenueRecognition = os.postExportsRevenueRecognition.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postExportsCreditNotes = os.postExportsCreditNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportsCoupons = os.postExportsCoupons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportsOrders = os.postExportsOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportsItemPrices = os.postExportsItemPrices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportsSubscriptions = os.postExportsSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })

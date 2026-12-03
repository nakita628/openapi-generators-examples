import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInvoices = os.getInvoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvoices = os.postInvoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInvoicesLagoId = os.getInvoicesLagoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putInvoicesLagoId = os.putInvoicesLagoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInvoicesLagoId = os.deleteInvoicesLagoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvoicesLagoIdDownload = os.postInvoicesLagoIdDownload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInvoicesLagoIdDownloadXml = os.postInvoicesLagoIdDownloadXml.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putInvoicesLagoIdFinalize = os.putInvoicesLagoIdFinalize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInvoicesLagoIdLoseDispute = os.postInvoicesLagoIdLoseDispute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putInvoicesLagoIdRefresh = os.putInvoicesLagoIdRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvoicesLagoIdRetry = os.postInvoicesLagoIdRetry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvoicesLagoIdPaymentUrl = os.postInvoicesLagoIdPaymentUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInvoicesPreview = os.postInvoicesPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvoicesLagoIdRetryPayment = os.postInvoicesLagoIdRetryPayment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInvoicesLagoIdVoid = os.postInvoicesLagoIdVoid.handler(async ({ input }) => { throw new Error('Not implemented') })

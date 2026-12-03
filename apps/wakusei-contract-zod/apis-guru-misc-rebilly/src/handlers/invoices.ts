import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInvoices = os.getInvoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvoices = os.postInvoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInvoicesId = os.getInvoicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putInvoicesId = os.putInvoicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvoicesIdAbandon = os.postInvoicesIdAbandon.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvoicesIdIssue = os.postInvoicesIdIssue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInvoicesIdItems = os.getInvoicesIdItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvoicesIdItems = os.postInvoicesIdItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvoicesIdRecalculate = os.postInvoicesIdRecalculate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInvoicesIdReissue = os.postInvoicesIdReissue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInvoicesIdTimeline = os.getInvoicesIdTimeline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvoicesIdTimeline = os.postInvoicesIdTimeline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInvoicesIdTimelineMessageId = os.getInvoicesIdTimelineMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteInvoicesIdTimelineMessageId = os.deleteInvoicesIdTimelineMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInvoicesIdTransaction = os.postInvoicesIdTransaction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInvoicesIdTransactionAllocations = os.getInvoicesIdTransactionAllocations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInvoicesIdVoid = os.postInvoicesIdVoid.handler(async ({ input }) => { throw new Error('Not implemented') })

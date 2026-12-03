import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTransactions = os.getTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransactions = os.postTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransactionsId = os.getTransactionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTransactionsId = os.patchTransactionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransactionsIdQuery = os.postTransactionsIdQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransactionsIdRefund = os.postTransactionsIdRefund.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransactionsIdTimeline = os.getTransactionsIdTimeline.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransactionsIdTimeline = os.postTransactionsIdTimeline.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTransactionsIdTimelineMessageId = os.getTransactionsIdTimelineMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTransactionsIdTimelineMessageId =
  os.deleteTransactionsIdTimelineMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransactionsIdUpdate = os.postTransactionsIdUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })

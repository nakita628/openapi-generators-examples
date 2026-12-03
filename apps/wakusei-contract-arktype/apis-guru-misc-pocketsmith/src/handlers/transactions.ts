import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTransactionsId = os.getTransactionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTransactionsId = os.putTransactionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTransactionsId = os.deleteTransactionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransactionsIdAttachments = os.getTransactionsIdAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransactionsIdAttachments = os.postTransactionsIdAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTransactionsTransactionIdAttachmentsAttachmentId =
  os.deleteTransactionsTransactionIdAttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })

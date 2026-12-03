import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBankTransactions = os.getBankTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBankTransactions = os.postBankTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBankTransactions = os.putBankTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBankTransactionsBankTransactionID = os.getBankTransactionsBankTransactionID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBankTransactionsBankTransactionID =
  os.postBankTransactionsBankTransactionID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBankTransactionsBankTransactionIDAttachments =
  os.getBankTransactionsBankTransactionIDAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBankTransactionsBankTransactionIDAttachmentsAttachmentID =
  os.getBankTransactionsBankTransactionIDAttachmentsAttachmentID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBankTransactionsBankTransactionIDAttachmentsFileName =
  os.getBankTransactionsBankTransactionIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBankTransactionsBankTransactionIDAttachmentsFileName =
  os.postBankTransactionsBankTransactionIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBankTransactionsBankTransactionIDAttachmentsFileName =
  os.putBankTransactionsBankTransactionIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBankTransactionsBankTransactionIDHistory =
  os.getBankTransactionsBankTransactionIDHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBankTransactionsBankTransactionIDHistory =
  os.putBankTransactionsBankTransactionIDHistory.handler(async ({ input }) => { throw new Error('Not implemented') })

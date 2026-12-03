import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBankTransfers = os.getBankTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBankTransfers = os.postBankTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBankTransfers = os.putBankTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBankTransfersBankTransferID = os.getBankTransfersBankTransferID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBankTransfersBankTransferID = os.postBankTransfersBankTransferID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBankTransfersBankTransferIDAttachments =
  os.getBankTransfersBankTransferIDAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBankTransfersBankTransferIDAttachmentsAttachmentID =
  os.getBankTransfersBankTransferIDAttachmentsAttachmentID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBankTransfersBankTransferIDAttachmentsFileName =
  os.getBankTransfersBankTransferIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBankTransfersBankTransferIDAttachmentsFileName =
  os.postBankTransfersBankTransferIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBankTransfersBankTransferIDAttachmentsFileName =
  os.putBankTransfersBankTransferIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBankTransfersBankTransferIDHistory =
  os.getBankTransfersBankTransferIDHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBankTransfersBankTransferIDHistory =
  os.putBankTransfersBankTransferIDHistory.handler(async ({ input }) => { throw new Error('Not implemented') })

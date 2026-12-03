import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccounts = os.getAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccounts = os.putAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountID = os.getAccountsAccountID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsAccountID = os.postAccountsAccountID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountsAccountID = os.deleteAccountsAccountID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIDAttachments = os.getAccountsAccountIDAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountIDAttachmentsAttachmentID =
  os.getAccountsAccountIDAttachmentsAttachmentID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIDAttachmentsFileName =
  os.getAccountsAccountIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsAccountIDAttachmentsFileName =
  os.postAccountsAccountIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountsAccountIDAttachmentsFileName =
  os.putAccountsAccountIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })

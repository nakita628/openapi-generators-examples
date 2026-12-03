import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiKeyBalanceTransfers = os.getApiKeyBalanceTransfers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiKeyBalanceTransfers = os.postApiKeyBalanceTransfers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiKeyCreditTransfers = os.getApiKeyCreditTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiKeyCreditTransfers = os.postApiKeyCreditTransfers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiKeySubaccounts = os.getApiKeySubaccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiKeySubaccounts = os.postApiKeySubaccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiKeySubaccountsSubaccountKey = os.getApiKeySubaccountsSubaccountKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiKeySubaccountsSubaccountKey = os.patchApiKeySubaccountsSubaccountKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiKeyTransferNumber = os.postApiKeyTransferNumber.handler(async ({ input }) => { throw new Error('Not implemented') })

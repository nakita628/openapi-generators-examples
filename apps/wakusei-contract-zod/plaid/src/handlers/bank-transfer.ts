import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBankTransferGet = os.postBankTransferGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBankTransferCreate = os.postBankTransferCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBankTransferList = os.postBankTransferList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBankTransferCancel = os.postBankTransferCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBankTransferEventList = os.postBankTransferEventList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBankTransferEventSync = os.postBankTransferEventSync.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBankTransferSweepGet = os.postBankTransferSweepGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBankTransferSweepList = os.postBankTransferSweepList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBankTransferBalanceGet = os.postBankTransferBalanceGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBankTransferMigrateAccount = os.postBankTransferMigrateAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

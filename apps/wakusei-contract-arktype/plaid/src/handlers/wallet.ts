import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postWalletCreate = os.postWalletCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWalletGet = os.postWalletGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWalletList = os.postWalletList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWalletTransactionExecute = os.postWalletTransactionExecute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWalletTransactionGet = os.postWalletTransactionGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWalletTransactionList = os.postWalletTransactionList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

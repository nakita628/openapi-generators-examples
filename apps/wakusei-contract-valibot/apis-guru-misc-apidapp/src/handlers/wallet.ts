import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWallet = os.getWallet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWallet = os.postWallet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWalletAccount = os.getWalletAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWalletAccount = os.postWalletAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWalletAccountId = os.getWalletAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWalletAccountIdContract = os.postWalletAccountIdContract.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWalletAccountIdErc20 = os.postWalletAccountIdErc20.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWalletAccountIdPay = os.postWalletAccountIdPay.handler(async ({ input }) => { throw new Error('Not implemented') })

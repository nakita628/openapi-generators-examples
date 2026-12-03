import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postWalletTransactions = os.postWalletTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWalletTransactionsLagoId = os.getWalletTransactionsLagoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWalletTransactionsLagoIdPaymentUrl =
  os.postWalletTransactionsLagoIdPaymentUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWalletTransactionsLagoIdConsumptions =
  os.getWalletTransactionsLagoIdConsumptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWalletTransactionsLagoIdFundings = os.getWalletTransactionsLagoIdFundings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

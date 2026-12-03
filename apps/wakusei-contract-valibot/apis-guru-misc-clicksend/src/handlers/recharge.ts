import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRechargeCreditCard = os.getRechargeCreditCard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRechargeCreditCard = os.putRechargeCreditCard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRechargePackagesCountryCountry = os.getRechargePackagesCountryCountry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putRechargePurchasePackageId = os.putRechargePurchasePackageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRechargeTransactions = os.getRechargeTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRechargeTransactionsTransactionId = os.getRechargeTransactionsTransactionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

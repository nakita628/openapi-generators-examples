import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccounts = os.getAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsAccountOrderImpact = os.postAccountsAccountOrderImpact.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountOrders = os.getAccountsAccountOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsAccountOrders = os.postAccountsAccountOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountOrdersCustomerOrderId =
  os.getAccountsAccountOrdersCustomerOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountsAccountOrdersCustomerOrderId =
  os.putAccountsAccountOrdersCustomerOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountsAccountOrdersCustomerOrderId =
  os.deleteAccountsAccountOrdersCustomerOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountPositions = os.getAccountsAccountPositions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountSummary = os.getAccountsAccountSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountTrades = os.getAccountsAccountTrades.handler(async ({ input }) => { throw new Error('Not implemented') })

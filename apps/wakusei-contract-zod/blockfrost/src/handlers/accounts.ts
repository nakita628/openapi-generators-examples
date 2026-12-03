import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountsStakeAddress = os.getAccountsStakeAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsStakeAddressRewards = os.getAccountsStakeAddressRewards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsStakeAddressHistory = os.getAccountsStakeAddressHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsStakeAddressDelegations = os.getAccountsStakeAddressDelegations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsStakeAddressRegistrations = os.getAccountsStakeAddressRegistrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsStakeAddressWithdrawals = os.getAccountsStakeAddressWithdrawals.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsStakeAddressMirs = os.getAccountsStakeAddressMirs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsStakeAddressAddresses = os.getAccountsStakeAddressAddresses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsStakeAddressAddressesAssets =
  os.getAccountsStakeAddressAddressesAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsStakeAddressAddressesTotal =
  os.getAccountsStakeAddressAddressesTotal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsStakeAddressUtxos = os.getAccountsStakeAddressUtxos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsStakeAddressTransactions = os.getAccountsStakeAddressTransactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

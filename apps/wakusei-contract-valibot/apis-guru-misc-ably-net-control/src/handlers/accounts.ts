import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountsAccountIdApps = os.getAccountsAccountIdApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsAccountIdApps = os.postAccountsAccountIdApps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

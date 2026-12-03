import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountsAccountIdEnv = os.getAccountsAccountIdEnv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsAccountIdEnv = os.postAccountsAccountIdEnv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIdEnvKey = os.getAccountsAccountIdEnvKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAccountsAccountIdEnvKey = os.putAccountsAccountIdEnvKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccountsAccountIdEnvKey = os.deleteAccountsAccountIdEnvKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAccountsAccountIdEnvKey = os.patchAccountsAccountIdEnvKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccountsAccountIdEnvKeyValueId = os.deleteAccountsAccountIdEnvKeyValueId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsTypes = os.getAccountsTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccounts = os.getAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccounts = os.postAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountId = os.getAccountsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountsAccountId = os.putAccountsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountsAccountId = os.deleteAccountsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIdAudit = os.getAccountsAccountIdAudit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountIdAiGatewayToken = os.getAccountsAccountIdAiGatewayToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

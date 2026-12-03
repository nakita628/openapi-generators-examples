import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountsApiKeySecrets = os.getAccountsApiKeySecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsApiKeySecrets = os.postAccountsApiKeySecrets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsApiKeySecretsSecretId = os.getAccountsApiKeySecretsSecretId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccountsApiKeySecretsSecretId = os.deleteAccountsApiKeySecretsSecretId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

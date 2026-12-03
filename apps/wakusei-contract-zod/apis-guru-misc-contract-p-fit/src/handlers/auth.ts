import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuth = os.postAuth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthApiKey = os.getAuthApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthApiKey = os.postAuthApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthApiKeyInboxInboxId = os.getAuthApiKeyInboxInboxId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthApiKeyInboxInboxId = os.postAuthApiKeyInboxInboxId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuthApiKeyKey = os.getAuthApiKeyKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthApiKeyKey = os.deleteAuthApiKeyKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAuthApiKeyKey = os.patchAuthApiKeyKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthEphemeral = os.postAuthEphemeral.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthGetJWT = os.postAuthGetJWT.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthResetPassword = os.postAuthResetPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthToken = os.postAuthToken.handler(async ({ input }) => { throw new Error('Not implemented') })

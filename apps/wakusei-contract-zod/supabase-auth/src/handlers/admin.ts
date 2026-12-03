import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAdminGenerateLink = os.postAdminGenerateLink.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminAudit = os.getAdminAudit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminUsers = os.getAdminUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminUsersUserId = os.getAdminUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAdminUsersUserId = os.putAdminUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminUsersUserId = os.deleteAdminUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminUsersUserIdFactors = os.getAdminUsersUserIdFactors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAdminUsersUserIdFactorsFactorId = os.putAdminUsersUserIdFactorsFactorId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAdminUsersUserIdFactorsFactorId =
  os.deleteAdminUsersUserIdFactorsFactorId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminSsoProviders = os.getAdminSsoProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminSsoProviders = os.postAdminSsoProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminSsoProvidersSsoProviderId = os.getAdminSsoProvidersSsoProviderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAdminSsoProvidersSsoProviderId = os.putAdminSsoProvidersSsoProviderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAdminSsoProvidersSsoProviderId = os.deleteAdminSsoProvidersSsoProviderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminOauthClients = os.getAdminOauthClients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminOauthClients = os.postAdminOauthClients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminOauthClientsClientId = os.getAdminOauthClientsClientId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAdminOauthClientsClientId = os.putAdminOauthClientsClientId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAdminOauthClientsClientId = os.deleteAdminOauthClientsClientId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminOauthClientsClientIdRegenerateSecret =
  os.postAdminOauthClientsClientIdRegenerateSecret.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminCustomProviders = os.getAdminCustomProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminCustomProviders = os.postAdminCustomProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminCustomProvidersIdentifier = os.getAdminCustomProvidersIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAdminCustomProvidersIdentifier = os.putAdminCustomProvidersIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAdminCustomProvidersIdentifier = os.deleteAdminCustomProvidersIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postApiV1IntegrationsCreate = os.postApiV1IntegrationsCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1IntegrationsGet = os.getApiV1IntegrationsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1IntegrationsHistory = os.getApiV1IntegrationsHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1IntegrationsClearHistory = os.postApiV1IntegrationsClearHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1IntegrationsReplayOutgoing = os.postApiV1IntegrationsReplayOutgoing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1IntegrationsList = os.getApiV1IntegrationsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1IntegrationsUpdate = os.putApiV1IntegrationsUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1IntegrationsRemove = os.postApiV1IntegrationsRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1OauthAppsCreate = os.postApiV1OauthAppsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1OauthAppsUpdate = os.postApiV1OauthAppsUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1OauthAppsList = os.getApiV1OauthAppsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1OauthAppsGet = os.getApiV1OauthAppsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1OauthAppsDelete = os.postApiV1OauthAppsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })

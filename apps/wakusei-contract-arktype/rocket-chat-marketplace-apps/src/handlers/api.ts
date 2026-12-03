import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postApiAppsPublicAppIdIncoming = os.postApiAppsPublicAppIdIncoming.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAppsPublicAppIdTemplateMessage =
  os.postApiAppsPublicAppIdTemplateMessage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiApps = os.postApiApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAppsLogs = os.getApiAppsLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideoConferenceJitsiUpdateTimeout =
  os.postApiV1VideoConferenceJitsiUpdateTimeout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAppsMarketplace = os.getApiAppsMarketplace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAppsCategories = os.getApiAppsCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAppsInstalled = os.getApiAppsInstalled.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAppsAppId = os.getApiAppsAppId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiAppsAppId = os.deleteApiAppsAppId.handler(async ({ input }) => { throw new Error('Not implemented') })

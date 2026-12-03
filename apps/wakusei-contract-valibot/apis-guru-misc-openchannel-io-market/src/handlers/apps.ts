import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApps = os.getApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApps = os.postApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppsBySafeNameSafeName = os.getAppsBySafeNameSafeName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppsTextSearch = os.getAppsTextSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppsVersions = os.getAppsVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppsAppId = os.getAppsAppId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAppsAppId = os.deleteAppsAppId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppsAppIdLive = os.postAppsAppIdLive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppsAppIdPublish = os.postAppsAppIdPublish.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppsAppIdVersionsVersion = os.getAppsAppIdVersionsVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAppsAppIdVersionsVersion = os.postAppsAppIdVersionsVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAppsAppIdVersionsVersion = os.deleteAppsAppIdVersionsVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAppsAppIdVersionsVersion = os.patchAppsAppIdVersionsVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAppsAppIdVersionsVersionStatus = os.postAppsAppIdVersionsVersionStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

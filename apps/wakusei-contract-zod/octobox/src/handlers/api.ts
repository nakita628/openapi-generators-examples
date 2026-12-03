import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postApiNotificationsArchiveSelectedJson =
  os.postApiNotificationsArchiveSelectedJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiNotificationsDeleteSelectedJson =
  os.deleteApiNotificationsDeleteSelectedJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiNotificationsJson = os.getApiNotificationsJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiNotificationsLookupJson = os.getApiNotificationsLookupJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiNotificationsMarkReadSelectedJson =
  os.getApiNotificationsMarkReadSelectedJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiNotificationsMuteSelectedJson = os.postApiNotificationsMuteSelectedJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiNotificationsIdStarJson = os.postApiNotificationsIdStarJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiNotificationsSyncJson = os.postApiNotificationsSyncJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiNotificationsSyncingJson = os.getApiNotificationsSyncingJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiNotificationsUnreadCountJson = os.getApiNotificationsUnreadCountJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPinnedSearchesJson = os.getApiPinnedSearchesJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPinnedSearchesJson = os.postApiPinnedSearchesJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPinnedSearchesIdJson = os.getApiPinnedSearchesIdJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiPinnedSearchesIdJson = os.deleteApiPinnedSearchesIdJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiPinnedSearchesIdJson = os.patchApiPinnedSearchesIdJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiUsersProfileJson = os.getApiUsersProfileJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiUsersIdJson = os.deleteApiUsersIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiUsersIdJson = os.patchApiUsersIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })

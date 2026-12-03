import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAdminBackupsJson = os.getAdminBackupsJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminBackupsJson = os.postAdminBackupsJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminBackupsFilename = os.getAdminBackupsFilename.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAdminBackupsFilename = os.putAdminBackupsFilename.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminBadgesJson = os.getAdminBadgesJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminBadgesJson = os.postAdminBadgesJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAdminBadgesIdJson = os.putAdminBadgesIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminBadgesIdJson = os.deleteAdminBadgesIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminGroupsJson = os.postAdminGroupsJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminGroupsIdJson = os.deleteAdminGroupsIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminUsersIdJson = os.getAdminUsersIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminUsersIdJson = os.deleteAdminUsersIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAdminUsersIdActivateJson = os.putAdminUsersIdActivateJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAdminUsersIdDeactivateJson = os.putAdminUsersIdDeactivateJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAdminUsersIdSuspendJson = os.putAdminUsersIdSuspendJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAdminUsersIdSilenceJson = os.putAdminUsersIdSilenceJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAdminUsersIdAnonymizeJson = os.putAdminUsersIdAnonymizeJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminUsersIdMergeJson = os.postAdminUsersIdMergeJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminUsersIdLogOutJson = os.postAdminUsersIdLogOutJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminUsersJson = os.getAdminUsersJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminUsersListFlagJson = os.getAdminUsersListFlagJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsersUserGidNotifications = os.getUsersUserGidNotifications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersUserGidNotificationsMarkRead =
  os.postUsersUserGidNotificationsMarkRead.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserGidNotificationsMarkUnread =
  os.postUsersUserGidNotificationsMarkUnread.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserGidTeamMemberships = os.getUsersUserGidTeamMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserGidTeams = os.getUsersUserGidTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserGidUserTaskList = os.getUsersUserGidUserTaskList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserGid = os.getUsersUserGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersUserGid = os.putUsersUserGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserGidFavorites = os.getUsersUserGidFavorites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserGidWorkspaceMemberships = os.getUsersUserGidWorkspaceMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

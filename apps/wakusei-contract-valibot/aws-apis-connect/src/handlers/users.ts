import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putUsersInstanceId = os.putUsersInstanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersInstanceIdUserId = os.getUsersInstanceIdUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersInstanceIdUserId = os.deleteUsersInstanceIdUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersInstanceIdUserIdContact = os.postUsersInstanceIdUserIdContact.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putUsersInstanceIdUserIdStatus = os.putUsersInstanceIdUserIdStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersInstanceIdUserIdHierarchy = os.postUsersInstanceIdUserIdHierarchy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersInstanceIdUserIdIdentityInfo =
  os.postUsersInstanceIdUserIdIdentityInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersInstanceIdUserIdPhoneConfig = os.postUsersInstanceIdUserIdPhoneConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersInstanceIdUserIdRoutingProfile =
  os.postUsersInstanceIdUserIdRoutingProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersInstanceIdUserIdSecurityProfiles =
  os.postUsersInstanceIdUserIdSecurityProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })

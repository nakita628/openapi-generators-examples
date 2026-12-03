import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserId = os.getUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersUserIdChangePassword = os.putUsersUserIdChangePassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersUserIdCheckPermissions = os.postUsersUserIdCheckPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdDutyStatus = os.getUsersUserIdDutyStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdImage = os.getUsersUserIdImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdImage = os.postUsersUserIdImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersUserIdProfile = os.putUsersUserIdProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdPunchIn = os.postUsersUserIdPunchIn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdPunchInAsManager = os.postUsersUserIdPunchInAsManager.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersUserIdPunchOut = os.postUsersUserIdPunchOut.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdSetupProgress = os.getUsersUserIdSetupProgress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

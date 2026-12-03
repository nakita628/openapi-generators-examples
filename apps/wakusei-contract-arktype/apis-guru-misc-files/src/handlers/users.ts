import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsers = os.postUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersId = os.getUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersId = os.deleteUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersId = os.patchUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersId2faReset = os.postUsersId2faReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersIdResendWelcomeEmail = os.postUsersIdResendWelcomeEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersIdUnlock = os.postUsersIdUnlock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdApiKeys = os.getUsersUserIdApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdApiKeys = os.postUsersUserIdApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdCipherUses = os.getUsersUserIdCipherUses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdGroups = os.getUsersUserIdGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdPermissions = os.getUsersUserIdPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdPublicKeys = os.getUsersUserIdPublicKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdPublicKeys = os.postUsersUserIdPublicKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

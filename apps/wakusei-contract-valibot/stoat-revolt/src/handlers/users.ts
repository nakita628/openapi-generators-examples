import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsersMe = os.getUsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersTarget = os.getUsersTarget.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersTarget = os.patchUsersTarget.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersTargetFlags = os.getUsersTargetFlags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersMeUsername = os.patchUsersMeUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersTargetDefaultAvatar = os.getUsersTargetDefaultAvatar.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersTargetProfile = os.getUsersTargetProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersDms = os.getUsersDms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersTargetDm = os.getUsersTargetDm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersTargetMutual = os.getUsersTargetMutual.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersTargetFriend = os.putUsersTargetFriend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersTargetFriend = os.deleteUsersTargetFriend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersTargetBlock = os.putUsersTargetBlock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersTargetBlock = os.deleteUsersTargetBlock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersFriend = os.postUsersFriend.handler(async ({ input }) => { throw new Error('Not implemented') })

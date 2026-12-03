import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsers = os.postUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsers = os.deleteUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsers = os.patchUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersId = os.getUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersId = os.deleteUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersId = os.patchUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersIdTfaDisable = os.postUsersIdTfaDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersInvite = os.postUsersInvite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersInviteAccept = os.postUsersInviteAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersMe = os.getUsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersMe = os.patchUsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersMeTfaDisable = os.postUsersMeTfaDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersMeTfaEnable = os.postUsersMeTfaEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersMeTfaGenerate = os.postUsersMeTfaGenerate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersMeTrackPage = os.patchUsersMeTrackPage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersRegister = os.postUsersRegister.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersRegisterVerifyEmail = os.getUsersRegisterVerifyEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

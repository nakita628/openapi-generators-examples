import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUser = os.getUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUser = os.putUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserAccessTokens = os.getUserAccessTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserLogout = os.postUserLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserRegister = os.postUserRegister.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserSamlLogin = os.postUserSamlLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserUnregister = os.deleteUserUnregister.handler(async ({ input }) => { throw new Error('Not implemented') })

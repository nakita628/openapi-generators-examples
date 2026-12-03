import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAuthGrants = os.getAuthGrants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthGrantsId = os.deleteAuthGrantsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthLogout = os.postAuthLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthLogin = os.postAuthLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthSetup = os.postAuthSetup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthPassword = os.postAuthPassword.handler(async ({ input }) => { throw new Error('Not implemented') })

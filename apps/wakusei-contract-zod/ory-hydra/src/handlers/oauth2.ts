import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOauth2Auth = os.getOauth2Auth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauth2DeviceAuth = os.postOauth2DeviceAuth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauth2DeviceVerify = os.getOauth2DeviceVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauth2Register = os.postOauth2Register.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauth2RegisterId = os.getOauth2RegisterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOauth2RegisterId = os.putOauth2RegisterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOauth2RegisterId = os.deleteOauth2RegisterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauth2Revoke = os.postOauth2Revoke.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauth2SessionsLogout = os.getOauth2SessionsLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauth2Token = os.postOauth2Token.handler(async ({ input }) => { throw new Error('Not implemented') })

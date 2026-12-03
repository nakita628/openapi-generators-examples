import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthInit = os.postAuthInit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthJwt = os.postAuthJwt.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthRenew = os.postAuthRenew.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthToken = os.postAuthToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthToken = os.deleteAuthToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthTokenAccess = os.postAuthTokenAccess.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthTokenCode = os.getAuthTokenCode.handler(async ({ input }) => { throw new Error('Not implemented') })

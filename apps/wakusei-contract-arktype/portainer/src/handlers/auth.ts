import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuth = os.postAuth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthLogout = os.postAuthLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthOauthValidate = os.postAuthOauthValidate.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOauth2V2Tokeninfo = os.postOauth2V2Tokeninfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauth2V2Userinfo = os.getOauth2V2Userinfo.handler(async ({ input }) => { throw new Error('Not implemented') })

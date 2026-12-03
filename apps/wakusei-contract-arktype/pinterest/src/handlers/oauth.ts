import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOauthConversionToken = os.postOauthConversionToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthToken = os.postOauthToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthTokenRevoke = os.postOauthTokenRevoke.handler(async ({ input }) => { throw new Error('Not implemented') })

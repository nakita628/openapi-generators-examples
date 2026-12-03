import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOauthToken = os.postOauthToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthTokenRefresh = os.postOauthTokenRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })

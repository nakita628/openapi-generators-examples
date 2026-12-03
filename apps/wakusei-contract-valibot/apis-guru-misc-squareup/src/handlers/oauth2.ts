import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOauth2ClientsClientIdAccessTokenRenew =
  os.postOauth2ClientsClientIdAccessTokenRenew.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauth2Revoke = os.postOauth2Revoke.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauth2Token = os.postOauth2Token.handler(async ({ input }) => { throw new Error('Not implemented') })

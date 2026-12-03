import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOauth2IdpNameLogin = os.getOauth2IdpNameLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauth2IdpNameLogin = os.postOauth2IdpNameLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauth2IdpNameTokens = os.getOauth2IdpNameTokens.handler(async ({ input }) => { throw new Error('Not implemented') })

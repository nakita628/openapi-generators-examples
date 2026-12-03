import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOidcLogin = os.getOidcLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOidcLogout = os.getOidcLogout.handler(async ({ input }) => { throw new Error('Not implemented') })

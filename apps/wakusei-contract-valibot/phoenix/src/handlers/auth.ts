import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthLogin = os.postAuthLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthLogout = os.getAuthLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthRefresh = os.postAuthRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthPasswordResetEmail = os.postAuthPasswordResetEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthPasswordReset = os.postAuthPasswordReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthLdapLogin = os.postAuthLdapLogin.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAuthMe = os.getAuthMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthPlex = os.postAuthPlex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthLocal = os.postAuthLocal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthLogout = os.postAuthLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthResetPassword = os.postAuthResetPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthResetPasswordGuid = os.postAuthResetPasswordGuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

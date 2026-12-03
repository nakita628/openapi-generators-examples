import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthSimpleLogin = os.postAuthSimpleLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthResetValidate = os.getAuthResetValidate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthResetPassword = os.postAuthResetPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthResetValidatePassword = os.postAuthResetValidatePassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthResetPasswordEmail = os.postAuthResetPasswordEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

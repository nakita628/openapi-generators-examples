import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAdmins = os.getAdmins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdmins = os.postAdmins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminsUsername = os.getAdminsUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAdminsUsername = os.putAdminsUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminsUsername = os.deleteAdminsUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAdminsUsername2faDisable = os.putAdminsUsername2faDisable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminsUsernameForgotPassword = os.postAdminsUsernameForgotPassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminsUsernameResetPassword = os.postAdminsUsernameResetPassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postResetPasswordRequest = os.postResetPasswordRequest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postResetPassword = os.postResetPassword.handler(async ({ input }) => { throw new Error('Not implemented') })

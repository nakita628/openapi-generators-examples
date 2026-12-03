import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putForgotPassword = os.putForgotPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putForgotPasswordVerify = os.putForgotPasswordVerify.handler(async ({ input }) => { throw new Error('Not implemented') })

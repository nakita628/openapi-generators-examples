import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postVerifyEmail = os.postVerifyEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putVerifyEmail = os.putVerifyEmail.handler(async ({ input }) => { throw new Error('Not implemented') })

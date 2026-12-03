import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMe = os.getMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMePassword = os.putMePassword.handler(async ({ input }) => { throw new Error('Not implemented') })

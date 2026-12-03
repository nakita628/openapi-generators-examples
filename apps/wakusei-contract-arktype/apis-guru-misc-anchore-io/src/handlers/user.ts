import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUser = os.getUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserCredentials = os.getUserCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserCredentials = os.postUserCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })

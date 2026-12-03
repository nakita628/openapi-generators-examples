import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUser = os.postUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUserId = os.getUserUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserUserId = os.deleteUserUserId.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putUserId = os.putUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserId = os.deleteUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUser = os.getUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUser = os.postUser.handler(async ({ input }) => { throw new Error('Not implemented') })

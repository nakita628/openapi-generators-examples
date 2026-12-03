import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserRequests = os.getUserRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserRequests = os.postUserRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserRequestsId = os.getUserRequestsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserRequestsId = os.deleteUserRequestsId.handler(async ({ input }) => { throw new Error('Not implemented') })

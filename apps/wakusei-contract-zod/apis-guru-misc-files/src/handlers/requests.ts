import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRequests = os.getRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRequests = os.postRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRequestsFoldersPath = os.getRequestsFoldersPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRequestsId = os.deleteRequestsId.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccessRequests = os.getAccessRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccessRequests = os.postAccessRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccessRequestsAccessRequestGidApprove =
  os.postAccessRequestsAccessRequestGidApprove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccessRequestsAccessRequestGidReject =
  os.postAccessRequestsAccessRequestGidReject.handler(async ({ input }) => { throw new Error('Not implemented') })

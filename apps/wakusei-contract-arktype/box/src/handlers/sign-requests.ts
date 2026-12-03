import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSignRequestsSignRequestIdCancel = os.postSignRequestsSignRequestIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSignRequestsSignRequestIdResend = os.postSignRequestsSignRequestIdResend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSignRequestsSignRequestId = os.getSignRequestsSignRequestId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSignRequests = os.getSignRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSignRequests = os.postSignRequests.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRequest = os.getRequest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRequest = os.postRequest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRequestCount = os.getRequestCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRequestRequestId = os.getRequestRequestId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRequestRequestId = os.putRequestRequestId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRequestRequestId = os.deleteRequestRequestId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRequestRequestIdRetry = os.postRequestRequestIdRetry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRequestRequestIdStatus = os.postRequestRequestIdStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

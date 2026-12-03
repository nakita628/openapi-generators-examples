import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRequests = os.getRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRequestsId = os.getRequestsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRequestsIdRawBody = os.getRequestsIdRawBody.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRequestsIdRetry = os.postRequestsIdRetry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRequestsIdEvents = os.getRequestsIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRequestsIdIgnoredEvents = os.getRequestsIdIgnoredEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

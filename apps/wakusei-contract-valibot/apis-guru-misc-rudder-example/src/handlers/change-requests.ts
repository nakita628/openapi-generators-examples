import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChangeRequestsChangeRequestId = os.getChangeRequestsChangeRequestId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChangeRequestsChangeRequestId = os.postChangeRequestsChangeRequestId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteChangeRequestsChangeRequestId = os.deleteChangeRequestsChangeRequestId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChangeRequestsChangeRequestIdAccept =
  os.postChangeRequestsChangeRequestIdAccept.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWireDrawdownRequests = os.getWireDrawdownRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWireDrawdownRequests = os.postWireDrawdownRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWireDrawdownRequestsWireDrawdownRequestId =
  os.getWireDrawdownRequestsWireDrawdownRequestId.handler(async ({ input }) => { throw new Error('Not implemented') })

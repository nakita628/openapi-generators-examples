import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInboundWireDrawdownRequests = os.getInboundWireDrawdownRequests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInboundWireDrawdownRequestsInboundWireDrawdownRequestId =
  os.getInboundWireDrawdownRequestsInboundWireDrawdownRequestId.handler(async ({ input }) => { throw new Error('Not implemented') })

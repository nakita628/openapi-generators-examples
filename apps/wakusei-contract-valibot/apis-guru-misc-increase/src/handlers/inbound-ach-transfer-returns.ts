import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInboundAchTransferReturns = os.getInboundAchTransferReturns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInboundAchTransferReturns = os.postInboundAchTransferReturns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInboundAchTransferReturnsInboundAchTransferReturnId =
  os.getInboundAchTransferReturnsInboundAchTransferReturnId.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWireTransfers = os.getWireTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWireTransfers = os.postWireTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWireTransfersWireTransferId = os.getWireTransfersWireTransferId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWireTransfersWireTransferIdApprove =
  os.postWireTransfersWireTransferIdApprove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWireTransfersWireTransferIdCancel =
  os.postWireTransfersWireTransferIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })

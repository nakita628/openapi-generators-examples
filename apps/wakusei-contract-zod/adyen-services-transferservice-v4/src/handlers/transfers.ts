import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTransfers = os.getTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransfers = os.postTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransfersApprove = os.postTransfersApprove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransfersCancel = os.postTransfersCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransfersId = os.getTransfersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransfersTransferIdReturns = os.postTransfersTransferIdReturns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

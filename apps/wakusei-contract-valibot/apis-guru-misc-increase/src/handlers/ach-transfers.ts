import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAchTransfers = os.getAchTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAchTransfers = os.postAchTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAchTransfersAchTransferId = os.getAchTransfersAchTransferId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAchTransfersAchTransferIdApprove = os.postAchTransfersAchTransferIdApprove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAchTransfersAchTransferIdCancel = os.postAchTransfersAchTransferIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

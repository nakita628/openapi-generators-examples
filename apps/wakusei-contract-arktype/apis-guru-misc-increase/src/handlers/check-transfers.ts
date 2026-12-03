import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCheckTransfers = os.getCheckTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCheckTransfers = os.postCheckTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCheckTransfersCheckTransferId = os.getCheckTransfersCheckTransferId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCheckTransfersCheckTransferIdApprove =
  os.postCheckTransfersCheckTransferIdApprove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCheckTransfersCheckTransferIdCancel =
  os.postCheckTransfersCheckTransferIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCheckTransfersCheckTransferIdStopPayment =
  os.postCheckTransfersCheckTransferIdStopPayment.handler(async ({ input }) => { throw new Error('Not implemented') })

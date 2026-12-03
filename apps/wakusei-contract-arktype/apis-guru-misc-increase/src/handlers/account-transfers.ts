import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountTransfers = os.getAccountTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountTransfers = os.postAccountTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountTransfersAccountTransferId = os.getAccountTransfersAccountTransferId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountTransfersAccountTransferIdApprove =
  os.postAccountTransfersAccountTransferIdApprove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountTransfersAccountTransferIdCancel =
  os.postAccountTransfersAccountTransferIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBlock = os.getBlock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBlockId = os.getBlockId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBlockIdTransaction = os.getBlockIdTransaction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBlockIdTransactionIndex = os.getBlockIdTransactionIndex.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

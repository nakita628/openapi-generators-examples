import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBlocksLatest = os.getBlocksLatest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBlocksLatestTxs = os.getBlocksLatestTxs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBlocksLatestTxsCbor = os.getBlocksLatestTxsCbor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBlocksHashOrNumber = os.getBlocksHashOrNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBlocksHashOrNumberNext = os.getBlocksHashOrNumberNext.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBlocksHashOrNumberPrevious = os.getBlocksHashOrNumberPrevious.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBlocksSlotSlotNumber = os.getBlocksSlotSlotNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBlocksEpochEpochNumberSlotSlotNumber =
  os.getBlocksEpochEpochNumberSlotSlotNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBlocksHashOrNumberTxs = os.getBlocksHashOrNumberTxs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBlocksHashOrNumberTxsCbor = os.getBlocksHashOrNumberTxsCbor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBlocksHashOrNumberAddresses = os.getBlocksHashOrNumberAddresses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

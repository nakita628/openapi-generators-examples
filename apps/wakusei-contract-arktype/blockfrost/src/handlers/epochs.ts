import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEpochsLatest = os.getEpochsLatest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEpochsLatestParameters = os.getEpochsLatestParameters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEpochsNumber = os.getEpochsNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEpochsNumberNext = os.getEpochsNumberNext.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEpochsNumberPrevious = os.getEpochsNumberPrevious.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEpochsNumberStakes = os.getEpochsNumberStakes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEpochsNumberStakesPoolId = os.getEpochsNumberStakesPoolId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEpochsNumberBlocks = os.getEpochsNumberBlocks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEpochsNumberBlocksPoolId = os.getEpochsNumberBlocksPoolId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEpochsNumberParameters = os.getEpochsNumberParameters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

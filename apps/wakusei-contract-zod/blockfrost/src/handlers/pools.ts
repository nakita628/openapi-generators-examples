import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPools = os.getPools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPoolsExtended = os.getPoolsExtended.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPoolsRetired = os.getPoolsRetired.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPoolsRetiring = os.getPoolsRetiring.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPoolsPoolId = os.getPoolsPoolId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPoolsPoolIdHistory = os.getPoolsPoolIdHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPoolsPoolIdMetadata = os.getPoolsPoolIdMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPoolsPoolIdRelays = os.getPoolsPoolIdRelays.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPoolsPoolIdDelegators = os.getPoolsPoolIdDelegators.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPoolsPoolIdBlocks = os.getPoolsPoolIdBlocks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPoolsPoolIdUpdates = os.getPoolsPoolIdUpdates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPoolsPoolIdVotes = os.getPoolsPoolIdVotes.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTxsHash = os.getTxsHash.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTxsHashUtxos = os.getTxsHashUtxos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTxsHashStakes = os.getTxsHashStakes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTxsHashDelegations = os.getTxsHashDelegations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTxsHashWithdrawals = os.getTxsHashWithdrawals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTxsHashMirs = os.getTxsHashMirs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTxsHashPoolUpdates = os.getTxsHashPoolUpdates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTxsHashPoolRetires = os.getTxsHashPoolRetires.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTxsHashMetadata = os.getTxsHashMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTxsHashMetadataCbor = os.getTxsHashMetadataCbor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTxsHashRedeemers = os.getTxsHashRedeemers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTxsHashRequiredSigners = os.getTxsHashRequiredSigners.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTxsHashCbor = os.getTxsHashCbor.handler(async ({ input }) => { throw new Error('Not implemented') })

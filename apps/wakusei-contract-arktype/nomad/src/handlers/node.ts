import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNodeNodeId = os.getNodeNodeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeNodeIdAllocations = os.getNodeNodeIdAllocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNodeNodeIdDrain = os.postNodeNodeIdDrain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNodeNodeIdEligibility = os.postNodeNodeIdEligibility.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postNodeNodeIdPurge = os.postNodeNodeIdPurge.handler(async ({ input }) => { throw new Error('Not implemented') })

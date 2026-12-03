import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTrafficAllocations = os.getTrafficAllocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTrafficAllocations = os.postTrafficAllocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTrafficAllocationsLatest = os.getTrafficAllocationsLatest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTrafficAllocationsMetrics = os.getTrafficAllocationsMetrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTrafficAllocationsId = os.getTrafficAllocationsId.handler(async ({ input }) => { throw new Error('Not implemented') })

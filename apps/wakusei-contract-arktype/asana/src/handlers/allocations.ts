import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAllocationsAllocationGid = os.getAllocationsAllocationGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAllocationsAllocationGid = os.putAllocationsAllocationGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAllocationsAllocationGid = os.deleteAllocationsAllocationGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAllocations = os.getAllocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAllocations = os.postAllocations.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAllocationAllocID = os.getAllocationAllocID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAllocationAllocIDServices = os.getAllocationAllocIDServices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAllocationAllocIDStop = os.postAllocationAllocIDStop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

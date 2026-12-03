import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPrepayments = os.getPrepayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrepaymentsPrepaymentID = os.getPrepaymentsPrepaymentID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPrepaymentsPrepaymentIDAllocations =
  os.putPrepaymentsPrepaymentIDAllocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePrepaymentsPrepaymentIDAllocationsAllocationID =
  os.deletePrepaymentsPrepaymentIDAllocationsAllocationID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrepaymentsPrepaymentIDHistory = os.getPrepaymentsPrepaymentIDHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPrepaymentsPrepaymentIDHistory = os.putPrepaymentsPrepaymentIDHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

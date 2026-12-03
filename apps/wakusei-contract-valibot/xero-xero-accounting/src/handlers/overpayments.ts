import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOverpayments = os.getOverpayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOverpaymentsOverpaymentID = os.getOverpaymentsOverpaymentID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putOverpaymentsOverpaymentIDAllocations =
  os.putOverpaymentsOverpaymentIDAllocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOverpaymentsOverpaymentIDAllocationsAllocationID =
  os.deleteOverpaymentsOverpaymentIDAllocationsAllocationID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOverpaymentsOverpaymentIDHistory = os.getOverpaymentsOverpaymentIDHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putOverpaymentsOverpaymentIDHistory = os.putOverpaymentsOverpaymentIDHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

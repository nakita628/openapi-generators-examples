import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBills = os.getBills.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillsOcdBillOpenstatesBillId = os.getBillsOcdBillOpenstatesBillId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBillsJurisdictionSessionBillId = os.getBillsJurisdictionSessionBillId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

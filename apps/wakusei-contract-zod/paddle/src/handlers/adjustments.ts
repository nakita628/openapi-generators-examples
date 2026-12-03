import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAdjustments = os.getAdjustments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdjustments = os.postAdjustments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdjustmentsAdjustmentIdCreditNote = os.getAdjustmentsAdjustmentIdCreditNote.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deleteLegalHoldsLegalHoldIdCancelDescription =
  os.deleteLegalHoldsLegalHoldIdCancelDescription.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLegalHolds = os.getLegalHolds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLegalHolds = os.postLegalHolds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLegalHoldsLegalHoldId = os.getLegalHoldsLegalHoldId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLegalHoldsLegalHoldIdRecoveryPoints =
  os.getLegalHoldsLegalHoldIdRecoveryPoints.handler(async ({ input }) => { throw new Error('Not implemented') })

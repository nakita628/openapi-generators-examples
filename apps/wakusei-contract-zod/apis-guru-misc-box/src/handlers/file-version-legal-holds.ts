import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFileVersionLegalHolds = os.getFileVersionLegalHolds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFileVersionLegalHoldsFileVersionLegalHoldId =
  os.getFileVersionLegalHoldsFileVersionLegalHoldId.handler(async ({ input }) => { throw new Error('Not implemented') })

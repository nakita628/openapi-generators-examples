import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postInternationalStandingOrderConsents =
  os.postInternationalStandingOrderConsents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInternationalStandingOrderConsentsConsentId =
  os.getInternationalStandingOrderConsentsConsentId.handler(async ({ input }) => { throw new Error('Not implemented') })

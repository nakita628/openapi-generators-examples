import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postFilePaymentConsents = os.postFilePaymentConsents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilePaymentConsentsConsentId = os.getFilePaymentConsentsConsentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFilePaymentConsentsConsentIdFile = os.getFilePaymentConsentsConsentIdFile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFilePaymentConsentsConsentIdFile = os.postFilePaymentConsentsConsentIdFile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

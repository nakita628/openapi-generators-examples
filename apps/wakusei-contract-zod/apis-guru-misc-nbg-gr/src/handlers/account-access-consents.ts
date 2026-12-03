import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAccountAccessConsents = os.postAccountAccessConsents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountAccessConsentsConsentId = os.getAccountAccessConsentsConsentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccountAccessConsentsConsentId = os.deleteAccountAccessConsentsConsentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

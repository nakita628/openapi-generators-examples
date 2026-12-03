import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postFdxNotifications = os.postFdxNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFdxRecipients = os.getFdxRecipients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFdxConsents = os.getFdxConsents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFdxConsentsConsentIdRevocation = os.getFdxConsentsConsentIdRevocation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putFdxConsentsConsentIdRevocation = os.putFdxConsentsConsentIdRevocation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFdxConsentsConsentId = os.getFdxConsentsConsentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFdxRecipientRecipientId = os.getFdxRecipientRecipientId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEmailOtpAuthProviders = os.getEmailOtpAuthProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmailOtpAuthProvidersId = os.getEmailOtpAuthProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

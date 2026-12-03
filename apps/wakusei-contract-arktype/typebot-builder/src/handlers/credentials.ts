import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCredentialsGoogleSheetsConsentUrl = os.getCredentialsGoogleSheetsConsentUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCredentialsGoogleSheetsCallback = os.getCredentialsGoogleSheetsCallback.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1VerificationTokensGenerate = os.postV1VerificationTokensGenerate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1LocationFetchVerificationOptions =
  os.postV1LocationFetchVerificationOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameVoiceOfMerchantState = os.getV1NameVoiceOfMerchantState.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1NameComplete = os.postV1NameComplete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameVerify = os.postV1NameVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentVerifications = os.getV1ParentVerifications.handler(async ({ input }) => { throw new Error('Not implemented') })

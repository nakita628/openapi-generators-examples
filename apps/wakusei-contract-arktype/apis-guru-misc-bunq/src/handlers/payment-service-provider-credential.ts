import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPaymentServiceProviderCredential = os.postPaymentServiceProviderCredential.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPaymentServiceProviderCredentialItemId =
  os.getPaymentServiceProviderCredentialItemId.handler(async ({ input }) => { throw new Error('Not implemented') })

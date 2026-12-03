import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCheckoutDomains = os.getCheckoutDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCheckoutDomainsDomainId = os.getCheckoutDomainsDomainId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCheckoutDomainsDomainId = os.deleteCheckoutDomainsDomainId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCheckoutDomainsDomainIdVerifyPaymentMethod =
  os.postCheckoutDomainsDomainIdVerifyPaymentMethod.handler(async ({ input }) => { throw new Error('Not implemented') })

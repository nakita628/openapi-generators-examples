import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCheckoutTenantCheckoutId = os.getCheckoutTenantCheckoutId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchCheckoutTenantCheckoutId = os.patchCheckoutTenantCheckoutId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCheckoutTenantCheckoutIdFulfilmentAvailabletimes =
  os.getCheckoutTenantCheckoutIdFulfilmentAvailabletimes.handler(async ({ input }) => { throw new Error('Not implemented') })

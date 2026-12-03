import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCustomersCustomerIdAddresses = os.getCustomersCustomerIdAddresses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCustomersCustomerIdAddresses = os.postCustomersCustomerIdAddresses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCustomersCustomerIdAddressesAddressId =
  os.getCustomersCustomerIdAddressesAddressId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCustomersCustomerIdAddressesAddressId =
  os.patchCustomersCustomerIdAddressesAddressId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomersCustomerIdBusinesses = os.getCustomersCustomerIdBusinesses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCustomersCustomerIdBusinesses = os.postCustomersCustomerIdBusinesses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCustomersCustomerIdBusinessesBusinessId =
  os.getCustomersCustomerIdBusinessesBusinessId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCustomersCustomerIdBusinessesBusinessId =
  os.patchCustomersCustomerIdBusinessesBusinessId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomers = os.getCustomers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCustomers = os.postCustomers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomersCustomerId = os.getCustomersCustomerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCustomersCustomerId = os.patchCustomersCustomerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomersCustomerIdCreditBalances = os.getCustomersCustomerIdCreditBalances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCustomersCustomerIdAuthToken = os.postCustomersCustomerIdAuthToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCustomersCustomerIdPortalSessions =
  os.postCustomersCustomerIdPortalSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomersCustomerIdPaymentMethods = os.getCustomersCustomerIdPaymentMethods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCustomersCustomerIdPaymentMethodsPaymentMethodId =
  os.getCustomersCustomerIdPaymentMethodsPaymentMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCustomersCustomerIdPaymentMethodsPaymentMethodId =
  os.deleteCustomersCustomerIdPaymentMethodsPaymentMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })

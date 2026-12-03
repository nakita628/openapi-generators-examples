import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCustomerSupportCustomers = os.getCustomerSupportCustomers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCustomerSupportCustomers = os.postCustomerSupportCustomers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCustomerSupportCustomersId = os.getCustomerSupportCustomersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCustomerSupportCustomersId = os.deleteCustomerSupportCustomersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchCustomerSupportCustomersId = os.patchCustomerSupportCustomersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

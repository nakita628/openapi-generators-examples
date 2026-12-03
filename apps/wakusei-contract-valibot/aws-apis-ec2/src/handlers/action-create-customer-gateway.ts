import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateCustomerGateway = os.getActionCreateCustomerGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateCustomerGateway = os.postActionCreateCustomerGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

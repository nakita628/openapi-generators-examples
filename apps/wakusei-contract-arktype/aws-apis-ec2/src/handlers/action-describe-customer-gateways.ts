import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeCustomerGateways = os.getActionDescribeCustomerGateways.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeCustomerGateways = os.postActionDescribeCustomerGateways.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeCarrierGateways = os.getActionDescribeCarrierGateways.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeCarrierGateways = os.postActionDescribeCarrierGateways.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

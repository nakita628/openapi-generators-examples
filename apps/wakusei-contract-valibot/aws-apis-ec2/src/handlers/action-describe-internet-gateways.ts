import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeInternetGateways = os.getActionDescribeInternetGateways.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeInternetGateways = os.postActionDescribeInternetGateways.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

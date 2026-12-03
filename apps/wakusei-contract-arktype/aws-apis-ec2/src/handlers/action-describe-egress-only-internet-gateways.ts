import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeEgressOnlyInternetGateways =
  os.getActionDescribeEgressOnlyInternetGateways.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeEgressOnlyInternetGateways =
  os.postActionDescribeEgressOnlyInternetGateways.handler(async ({ input }) => { throw new Error('Not implemented') })

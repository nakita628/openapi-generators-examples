import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeNetworkAcls = os.getActionDescribeNetworkAcls.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeNetworkAcls = os.postActionDescribeNetworkAcls.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

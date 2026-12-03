import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeNetworkInterfaces = os.getActionDescribeNetworkInterfaces.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeNetworkInterfaces = os.postActionDescribeNetworkInterfaces.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

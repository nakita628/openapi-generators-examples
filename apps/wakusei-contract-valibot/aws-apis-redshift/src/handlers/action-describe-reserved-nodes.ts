import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeReservedNodes = os.getActionDescribeReservedNodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeReservedNodes = os.postActionDescribeReservedNodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

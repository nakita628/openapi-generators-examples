import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeCoipPools = os.getActionDescribeCoipPools.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeCoipPools = os.postActionDescribeCoipPools.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

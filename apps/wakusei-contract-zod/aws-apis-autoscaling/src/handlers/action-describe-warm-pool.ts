import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeWarmPool = os.getActionDescribeWarmPool.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeWarmPool = os.postActionDescribeWarmPool.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

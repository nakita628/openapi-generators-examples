import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeAccountLimits = os.getActionDescribeAccountLimits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeAccountLimits = os.postActionDescribeAccountLimits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

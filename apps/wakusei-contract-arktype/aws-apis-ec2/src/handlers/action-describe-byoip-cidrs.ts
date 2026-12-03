import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeByoipCidrs = os.getActionDescribeByoipCidrs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeByoipCidrs = os.postActionDescribeByoipCidrs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

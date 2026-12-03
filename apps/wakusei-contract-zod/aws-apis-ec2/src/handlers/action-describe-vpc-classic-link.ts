import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeVpcClassicLink = os.getActionDescribeVpcClassicLink.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeVpcClassicLink = os.postActionDescribeVpcClassicLink.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeVpcEndpoints = os.getActionDescribeVpcEndpoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeVpcEndpoints = os.postActionDescribeVpcEndpoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

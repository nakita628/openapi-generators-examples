import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeVpcAttribute = os.getActionDescribeVpcAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeVpcAttribute = os.postActionDescribeVpcAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

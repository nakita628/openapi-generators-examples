import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeStackResource = os.getActionDescribeStackResource.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeStackResource = os.postActionDescribeStackResource.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

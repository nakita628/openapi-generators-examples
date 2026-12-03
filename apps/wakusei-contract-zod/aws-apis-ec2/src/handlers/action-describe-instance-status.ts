import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeInstanceStatus = os.getActionDescribeInstanceStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeInstanceStatus = os.postActionDescribeInstanceStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

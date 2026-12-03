import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeInstanceTypes = os.getActionDescribeInstanceTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeInstanceTypes = os.postActionDescribeInstanceTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

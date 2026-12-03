import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeEnvironments = os.getActionDescribeEnvironments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeEnvironments = os.postActionDescribeEnvironments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

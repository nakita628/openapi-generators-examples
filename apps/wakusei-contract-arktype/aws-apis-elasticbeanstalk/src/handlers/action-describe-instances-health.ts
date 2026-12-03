import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeInstancesHealth = os.getActionDescribeInstancesHealth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeInstancesHealth = os.postActionDescribeInstancesHealth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeInstanceHealth = os.getActionDescribeInstanceHealth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeInstanceHealth = os.postActionDescribeInstanceHealth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

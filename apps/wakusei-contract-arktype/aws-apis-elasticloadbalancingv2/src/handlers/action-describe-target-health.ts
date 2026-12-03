import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeTargetHealth = os.getActionDescribeTargetHealth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeTargetHealth = os.postActionDescribeTargetHealth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

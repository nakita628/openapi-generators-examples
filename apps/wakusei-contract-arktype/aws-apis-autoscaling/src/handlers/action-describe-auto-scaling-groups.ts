import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeAutoScalingGroups = os.getActionDescribeAutoScalingGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeAutoScalingGroups = os.postActionDescribeAutoScalingGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

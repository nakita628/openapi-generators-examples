import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeScalingActivities = os.getActionDescribeScalingActivities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeScalingActivities = os.postActionDescribeScalingActivities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

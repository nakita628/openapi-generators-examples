import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeScalingParameters = os.getActionDescribeScalingParameters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeScalingParameters = os.postActionDescribeScalingParameters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeScalingProcessTypes = os.getActionDescribeScalingProcessTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeScalingProcessTypes =
  os.postActionDescribeScalingProcessTypes.handler(async ({ input }) => { throw new Error('Not implemented') })

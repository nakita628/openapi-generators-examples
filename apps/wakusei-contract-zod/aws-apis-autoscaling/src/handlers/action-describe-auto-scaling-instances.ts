import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeAutoScalingInstances =
  os.getActionDescribeAutoScalingInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeAutoScalingInstances =
  os.postActionDescribeAutoScalingInstances.handler(async ({ input }) => { throw new Error('Not implemented') })

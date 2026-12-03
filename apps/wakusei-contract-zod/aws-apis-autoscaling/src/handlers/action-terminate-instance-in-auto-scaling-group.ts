import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionTerminateInstanceInAutoScalingGroup =
  os.getActionTerminateInstanceInAutoScalingGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionTerminateInstanceInAutoScalingGroup =
  os.postActionTerminateInstanceInAutoScalingGroup.handler(async ({ input }) => { throw new Error('Not implemented') })

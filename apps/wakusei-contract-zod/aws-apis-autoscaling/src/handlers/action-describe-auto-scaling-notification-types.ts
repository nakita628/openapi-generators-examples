import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeAutoScalingNotificationTypes =
  os.getActionDescribeAutoScalingNotificationTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeAutoScalingNotificationTypes =
  os.postActionDescribeAutoScalingNotificationTypes.handler(async ({ input }) => { throw new Error('Not implemented') })

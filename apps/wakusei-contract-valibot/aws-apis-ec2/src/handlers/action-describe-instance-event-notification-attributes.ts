import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeInstanceEventNotificationAttributes =
  os.getActionDescribeInstanceEventNotificationAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeInstanceEventNotificationAttributes =
  os.postActionDescribeInstanceEventNotificationAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })

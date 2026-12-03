import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeNotificationConfigurations =
  os.getActionDescribeNotificationConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeNotificationConfigurations =
  os.postActionDescribeNotificationConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })

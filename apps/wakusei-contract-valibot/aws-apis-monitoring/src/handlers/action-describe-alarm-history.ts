import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeAlarmHistory = os.getActionDescribeAlarmHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeAlarmHistory = os.postActionDescribeAlarmHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

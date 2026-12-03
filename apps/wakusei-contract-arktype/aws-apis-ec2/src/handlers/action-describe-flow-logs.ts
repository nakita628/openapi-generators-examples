import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeFlowLogs = os.getActionDescribeFlowLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeFlowLogs = os.postActionDescribeFlowLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

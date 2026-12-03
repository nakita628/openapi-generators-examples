import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeFleetHistory = os.getActionDescribeFleetHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeFleetHistory = os.postActionDescribeFleetHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

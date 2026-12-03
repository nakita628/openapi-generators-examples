import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeTableRestoreStatus = os.getActionDescribeTableRestoreStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeTableRestoreStatus = os.postActionDescribeTableRestoreStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

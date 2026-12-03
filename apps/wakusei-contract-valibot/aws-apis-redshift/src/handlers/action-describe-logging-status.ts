import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeLoggingStatus = os.getActionDescribeLoggingStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeLoggingStatus = os.postActionDescribeLoggingStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

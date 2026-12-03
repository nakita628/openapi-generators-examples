import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeApplications = os.getActionDescribeApplications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeApplications = os.postActionDescribeApplications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

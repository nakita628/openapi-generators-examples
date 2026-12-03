import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeSecurityGroups = os.getActionDescribeSecurityGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeSecurityGroups = os.postActionDescribeSecurityGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

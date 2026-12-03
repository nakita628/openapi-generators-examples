import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeDBSecurityGroups = os.getActionDescribeDBSecurityGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeDBSecurityGroups = os.postActionDescribeDBSecurityGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

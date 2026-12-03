import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeUserGroups = os.getActionDescribeUserGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeUserGroups = os.postActionDescribeUserGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

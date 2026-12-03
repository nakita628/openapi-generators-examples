import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeOptionGroups = os.getActionDescribeOptionGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeOptionGroups = os.postActionDescribeOptionGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

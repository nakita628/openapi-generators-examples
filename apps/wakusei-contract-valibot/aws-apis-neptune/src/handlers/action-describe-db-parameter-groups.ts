import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeDBParameterGroups = os.getActionDescribeDBParameterGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeDBParameterGroups = os.postActionDescribeDBParameterGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

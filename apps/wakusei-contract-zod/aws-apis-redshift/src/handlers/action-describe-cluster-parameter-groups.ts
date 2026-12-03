import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeClusterParameterGroups =
  os.getActionDescribeClusterParameterGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeClusterParameterGroups =
  os.postActionDescribeClusterParameterGroups.handler(async ({ input }) => { throw new Error('Not implemented') })

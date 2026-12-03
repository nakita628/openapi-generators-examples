import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeClusterSecurityGroups =
  os.getActionDescribeClusterSecurityGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeClusterSecurityGroups =
  os.postActionDescribeClusterSecurityGroups.handler(async ({ input }) => { throw new Error('Not implemented') })

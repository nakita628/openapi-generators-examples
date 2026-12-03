import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeGlobalReplicationGroups =
  os.getActionDescribeGlobalReplicationGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeGlobalReplicationGroups =
  os.postActionDescribeGlobalReplicationGroups.handler(async ({ input }) => { throw new Error('Not implemented') })

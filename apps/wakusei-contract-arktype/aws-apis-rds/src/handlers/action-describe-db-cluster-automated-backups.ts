import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeDBClusterAutomatedBackups =
  os.getActionDescribeDBClusterAutomatedBackups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeDBClusterAutomatedBackups =
  os.postActionDescribeDBClusterAutomatedBackups.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeDBInstanceAutomatedBackups =
  os.getActionDescribeDBInstanceAutomatedBackups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeDBInstanceAutomatedBackups =
  os.postActionDescribeDBInstanceAutomatedBackups.handler(async ({ input }) => { throw new Error('Not implemented') })

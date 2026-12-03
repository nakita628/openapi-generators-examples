import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeOrderableDBInstanceOptions =
  os.getActionDescribeOrderableDBInstanceOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeOrderableDBInstanceOptions =
  os.postActionDescribeOrderableDBInstanceOptions.handler(async ({ input }) => { throw new Error('Not implemented') })

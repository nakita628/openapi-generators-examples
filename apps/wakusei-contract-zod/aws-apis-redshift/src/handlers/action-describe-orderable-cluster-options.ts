import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeOrderableClusterOptions =
  os.getActionDescribeOrderableClusterOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeOrderableClusterOptions =
  os.postActionDescribeOrderableClusterOptions.handler(async ({ input }) => { throw new Error('Not implemented') })

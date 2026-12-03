import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeDBEngineVersions = os.getActionDescribeDBEngineVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeDBEngineVersions = os.postActionDescribeDBEngineVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeApplicationVersions = os.getActionDescribeApplicationVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeApplicationVersions =
  os.postActionDescribeApplicationVersions.handler(async ({ input }) => { throw new Error('Not implemented') })

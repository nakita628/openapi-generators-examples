import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeDBLogFiles = os.getActionDescribeDBLogFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeDBLogFiles = os.postActionDescribeDBLogFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

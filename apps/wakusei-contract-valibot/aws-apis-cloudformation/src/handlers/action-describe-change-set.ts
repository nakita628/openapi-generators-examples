import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeChangeSet = os.getActionDescribeChangeSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeChangeSet = os.postActionDescribeChangeSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

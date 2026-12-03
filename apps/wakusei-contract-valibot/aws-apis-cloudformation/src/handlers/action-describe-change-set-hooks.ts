import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeChangeSetHooks = os.getActionDescribeChangeSetHooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeChangeSetHooks = os.postActionDescribeChangeSetHooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

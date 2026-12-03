import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeLifecycleHooks = os.getActionDescribeLifecycleHooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeLifecycleHooks = os.postActionDescribeLifecycleHooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

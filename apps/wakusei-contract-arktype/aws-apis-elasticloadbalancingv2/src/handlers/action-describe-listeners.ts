import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeListeners = os.getActionDescribeListeners.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeListeners = os.postActionDescribeListeners.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

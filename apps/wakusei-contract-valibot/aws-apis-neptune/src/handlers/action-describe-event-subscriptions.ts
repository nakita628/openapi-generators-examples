import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeEventSubscriptions = os.getActionDescribeEventSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeEventSubscriptions = os.postActionDescribeEventSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeStackEvents = os.getActionDescribeStackEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeStackEvents = os.postActionDescribeStackEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

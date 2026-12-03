import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribePublisher = os.getActionDescribePublisher.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribePublisher = os.postActionDescribePublisher.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

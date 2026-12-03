import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeServiceUpdates = os.getActionDescribeServiceUpdates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeServiceUpdates = os.postActionDescribeServiceUpdates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

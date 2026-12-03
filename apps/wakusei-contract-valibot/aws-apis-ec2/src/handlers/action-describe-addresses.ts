import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeAddresses = os.getActionDescribeAddresses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeAddresses = os.postActionDescribeAddresses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

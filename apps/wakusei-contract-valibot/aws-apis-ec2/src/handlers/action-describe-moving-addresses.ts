import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeMovingAddresses = os.getActionDescribeMovingAddresses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeMovingAddresses = os.postActionDescribeMovingAddresses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

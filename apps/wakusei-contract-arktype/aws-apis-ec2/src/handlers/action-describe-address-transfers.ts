import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeAddressTransfers = os.getActionDescribeAddressTransfers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeAddressTransfers = os.postActionDescribeAddressTransfers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

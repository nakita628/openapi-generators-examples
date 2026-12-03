import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeAddressesAttribute = os.getActionDescribeAddressesAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeAddressesAttribute = os.postActionDescribeAddressesAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

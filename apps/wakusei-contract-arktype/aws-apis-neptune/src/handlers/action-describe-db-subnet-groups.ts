import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeDBSubnetGroups = os.getActionDescribeDBSubnetGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeDBSubnetGroups = os.postActionDescribeDBSubnetGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeIdentityIdFormat = os.getActionDescribeIdentityIdFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeIdentityIdFormat = os.postActionDescribeIdentityIdFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

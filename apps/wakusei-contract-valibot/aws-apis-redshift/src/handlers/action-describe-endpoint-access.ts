import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeEndpointAccess = os.getActionDescribeEndpointAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeEndpointAccess = os.postActionDescribeEndpointAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

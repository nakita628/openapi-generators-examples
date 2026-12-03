import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeDBClusterParameters = os.getActionDescribeDBClusterParameters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeDBClusterParameters =
  os.postActionDescribeDBClusterParameters.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeDBClusterBacktracks = os.getActionDescribeDBClusterBacktracks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeDBClusterBacktracks =
  os.postActionDescribeDBClusterBacktracks.handler(async ({ input }) => { throw new Error('Not implemented') })

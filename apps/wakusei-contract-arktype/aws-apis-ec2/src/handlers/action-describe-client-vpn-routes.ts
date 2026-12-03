import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeClientVpnRoutes = os.getActionDescribeClientVpnRoutes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeClientVpnRoutes = os.postActionDescribeClientVpnRoutes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeStaleSecurityGroups = os.getActionDescribeStaleSecurityGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeStaleSecurityGroups =
  os.postActionDescribeStaleSecurityGroups.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeNetworkInterfacePermissions =
  os.getActionDescribeNetworkInterfacePermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeNetworkInterfacePermissions =
  os.postActionDescribeNetworkInterfacePermissions.handler(async ({ input }) => { throw new Error('Not implemented') })

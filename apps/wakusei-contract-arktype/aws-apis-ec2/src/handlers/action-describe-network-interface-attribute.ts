import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeNetworkInterfaceAttribute =
  os.getActionDescribeNetworkInterfaceAttribute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeNetworkInterfaceAttribute =
  os.postActionDescribeNetworkInterfaceAttribute.handler(async ({ input }) => { throw new Error('Not implemented') })

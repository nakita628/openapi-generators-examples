import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeEndpointAuthorization =
  os.getActionDescribeEndpointAuthorization.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeEndpointAuthorization =
  os.postActionDescribeEndpointAuthorization.handler(async ({ input }) => { throw new Error('Not implemented') })

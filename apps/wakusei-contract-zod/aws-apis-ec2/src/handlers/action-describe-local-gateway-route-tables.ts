import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeLocalGatewayRouteTables =
  os.getActionDescribeLocalGatewayRouteTables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeLocalGatewayRouteTables =
  os.postActionDescribeLocalGatewayRouteTables.handler(async ({ input }) => { throw new Error('Not implemented') })

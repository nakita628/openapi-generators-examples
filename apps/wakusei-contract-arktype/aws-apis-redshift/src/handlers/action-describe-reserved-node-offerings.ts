import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeReservedNodeOfferings =
  os.getActionDescribeReservedNodeOfferings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeReservedNodeOfferings =
  os.postActionDescribeReservedNodeOfferings.handler(async ({ input }) => { throw new Error('Not implemented') })

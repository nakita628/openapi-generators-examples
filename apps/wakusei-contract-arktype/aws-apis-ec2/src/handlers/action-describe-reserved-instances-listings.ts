import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeReservedInstancesListings =
  os.getActionDescribeReservedInstancesListings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeReservedInstancesListings =
  os.postActionDescribeReservedInstancesListings.handler(async ({ input }) => { throw new Error('Not implemented') })

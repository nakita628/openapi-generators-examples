import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeReservedInstancesModifications =
  os.getActionDescribeReservedInstancesModifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeReservedInstancesModifications =
  os.postActionDescribeReservedInstancesModifications.handler(async ({ input }) => { throw new Error('Not implemented') })

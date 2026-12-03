import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeReservedDBInstances = os.getActionDescribeReservedDBInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeReservedDBInstances =
  os.postActionDescribeReservedDBInstances.handler(async ({ input }) => { throw new Error('Not implemented') })

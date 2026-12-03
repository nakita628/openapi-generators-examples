import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeReservedInstances = os.getActionDescribeReservedInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeReservedInstances = os.postActionDescribeReservedInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

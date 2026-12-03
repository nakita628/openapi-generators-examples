import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeFleetInstances = os.getActionDescribeFleetInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeFleetInstances = os.postActionDescribeFleetInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

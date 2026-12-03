import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeSpotFleetInstances = os.getActionDescribeSpotFleetInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeSpotFleetInstances = os.postActionDescribeSpotFleetInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

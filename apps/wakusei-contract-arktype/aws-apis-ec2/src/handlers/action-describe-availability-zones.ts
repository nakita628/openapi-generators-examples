import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeAvailabilityZones = os.getActionDescribeAvailabilityZones.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeAvailabilityZones = os.postActionDescribeAvailabilityZones.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

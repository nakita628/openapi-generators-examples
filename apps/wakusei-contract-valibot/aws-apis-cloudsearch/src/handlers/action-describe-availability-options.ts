import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeAvailabilityOptions = os.getActionDescribeAvailabilityOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeAvailabilityOptions =
  os.postActionDescribeAvailabilityOptions.handler(async ({ input }) => { throw new Error('Not implemented') })

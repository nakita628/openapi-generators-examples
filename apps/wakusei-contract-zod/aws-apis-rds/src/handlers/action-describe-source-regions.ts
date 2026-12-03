import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeSourceRegions = os.getActionDescribeSourceRegions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeSourceRegions = os.postActionDescribeSourceRegions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeRegions = os.getActionDescribeRegions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeRegions = os.postActionDescribeRegions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

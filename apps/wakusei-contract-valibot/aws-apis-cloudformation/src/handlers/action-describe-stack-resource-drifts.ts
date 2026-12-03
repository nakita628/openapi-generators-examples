import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeStackResourceDrifts = os.getActionDescribeStackResourceDrifts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeStackResourceDrifts =
  os.postActionDescribeStackResourceDrifts.handler(async ({ input }) => { throw new Error('Not implemented') })

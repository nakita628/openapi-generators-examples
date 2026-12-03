import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeInsightRules = os.getActionDescribeInsightRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeInsightRules = os.postActionDescribeInsightRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

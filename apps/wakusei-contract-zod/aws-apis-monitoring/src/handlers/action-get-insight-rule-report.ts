import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetInsightRuleReport = os.getActionGetInsightRuleReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetInsightRuleReport = os.postActionGetInsightRuleReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

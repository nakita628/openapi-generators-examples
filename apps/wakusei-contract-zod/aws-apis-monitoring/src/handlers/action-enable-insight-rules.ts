import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionEnableInsightRules = os.getActionEnableInsightRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionEnableInsightRules = os.postActionEnableInsightRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

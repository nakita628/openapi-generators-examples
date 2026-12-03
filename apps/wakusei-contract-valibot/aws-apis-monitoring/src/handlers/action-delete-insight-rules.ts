import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteInsightRules = os.getActionDeleteInsightRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteInsightRules = os.postActionDeleteInsightRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListManagedInsightRules = os.getActionListManagedInsightRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListManagedInsightRules = os.postActionListManagedInsightRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

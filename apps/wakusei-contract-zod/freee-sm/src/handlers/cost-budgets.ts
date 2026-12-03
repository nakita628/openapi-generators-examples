import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCostBudgets = os.getCostBudgets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCostBudgets = os.postCostBudgets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCostBudgetsId = os.getCostBudgetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCostBudgetsId = os.patchCostBudgetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCostBudgetsIdCancellation = os.postCostBudgetsIdCancellation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

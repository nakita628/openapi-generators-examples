import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBudgets = os.getBudgets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBudgets = os.postBudgets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBudgetsBudgetGid = os.getBudgetsBudgetGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBudgetsBudgetGid = os.putBudgetsBudgetGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBudgetsBudgetGid = os.deleteBudgetsBudgetGid.handler(async ({ input }) => { throw new Error('Not implemented') })

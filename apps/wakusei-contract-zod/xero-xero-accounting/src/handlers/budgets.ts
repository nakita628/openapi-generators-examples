import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBudgets = os.getBudgets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBudgetsBudgetID = os.getBudgetsBudgetID.handler(async ({ input }) => { throw new Error('Not implemented') })

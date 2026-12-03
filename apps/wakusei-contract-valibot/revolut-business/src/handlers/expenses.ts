import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getExpenses = os.getExpenses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExpensesExpenseId = os.getExpensesExpenseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExpensesExpenseIdReceiptsReceiptIdContent =
  os.getExpensesExpenseIdReceiptsReceiptIdContent.handler(async ({ input }) => { throw new Error('Not implemented') })

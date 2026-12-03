import { initTRPC } from '@trpc/server'
import { CashValidationRouter } from './cash-validation'
import { FinancialStatementsRouter } from './financial-statements'
import { BankStatementsPlusRouter } from './bank-statements-plus'

const t = initTRPC.create()

export const appRouter = t.router({
  CashValidation: CashValidationRouter,
  FinancialStatements: FinancialStatementsRouter,
  BankStatementsPlus: BankStatementsPlusRouter,
})

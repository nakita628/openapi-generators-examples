import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BalanceSheetResponseSchema,
  CashflowResponseSchema,
  IncomeByContactResponseSchema,
  ProfitAndLossResponseSchema,
  TrialBalanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const FinancialStatementsRouter = t.router({
  getFinancialStatementsBalanceSheet: t.procedure
    .input(v.partial(v.object({ balanceDate: v.string() })))
    .output(BalanceSheetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinancialStatementsCashflow: t.procedure
    .input(v.partial(v.object({ startDate: v.string(), endDate: v.string() })))
    .output(CashflowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinancialStatementsProfitAndLoss: t.procedure
    .input(v.partial(v.object({ startDate: v.string(), endDate: v.string() })))
    .output(ProfitAndLossResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinancialStatementsTrialBalance: t.procedure
    .input(v.partial(v.object({ endDate: v.string() })))
    .output(TrialBalanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinancialStatementsContactsRevenue: t.procedure
    .input(
      v.partial(
        v.object({
          contactIds: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.metadata({
              examples: [
                ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
              ],
            }),
          ),
          includeManualJournals: v.boolean(),
          startDate: v.string(),
          endDate: v.string(),
        }),
      ),
    )
    .output(IncomeByContactResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinancialStatementsContactsExpense: t.procedure
    .input(
      v.partial(
        v.object({
          contactIds: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.metadata({
              examples: [
                ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
              ],
            }),
          ),
          includeManualJournals: v.boolean(),
          startDate: v.string(),
          endDate: v.string(),
        }),
      ),
    )
    .output(IncomeByContactResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ balanceDate: z.string().exactOptional() }))
    .output(BalanceSheetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinancialStatementsCashflow: t.procedure
    .input(z.object({ startDate: z.string().exactOptional(), endDate: z.string().exactOptional() }))
    .output(CashflowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinancialStatementsProfitAndLoss: t.procedure
    .input(z.object({ startDate: z.string().exactOptional(), endDate: z.string().exactOptional() }))
    .output(ProfitAndLossResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinancialStatementsTrialBalance: t.procedure
    .input(z.object({ endDate: z.string().exactOptional() }))
    .output(TrialBalanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinancialStatementsContactsRevenue: t.procedure
    .input(
      z.object({
        contactIds: z
          .array(z.uuid())
          .meta({
            examples: [
              ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
            ],
          })
          .exactOptional(),
        includeManualJournals: z.boolean().exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
      }),
    )
    .output(IncomeByContactResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinancialStatementsContactsExpense: t.procedure
    .input(
      z.object({
        contactIds: z
          .array(z.uuid())
          .meta({
            examples: [
              ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
            ],
          })
          .exactOptional(),
        includeManualJournals: z.boolean().exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
      }),
    )
    .output(IncomeByContactResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

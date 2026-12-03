import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ balanceDate: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(BalanceSheetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinancialStatementsCashflow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CashflowResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinancialStatementsProfitAndLoss: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProfitAndLossResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinancialStatementsTrialBalance: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ endDate: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(TrialBalanceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinancialStatementsContactsRevenue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              jsonSchemaExamples: [
                ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
              ],
            }),
          ),
          includeManualJournals: Schema.optionalKey(Schema.Boolean),
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IncomeByContactResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinancialStatementsContactsExpense: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              jsonSchemaExamples: [
                ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
              ],
            }),
          ),
          includeManualJournals: Schema.optionalKey(Schema.Boolean),
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IncomeByContactResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ExpenseClaimSchema,
  ExpenseClaimsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
} from '../components'

const t = initTRPC.create()

export const ExpenseClaimsRouter = t.router({
  getExpenseClaims: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpenseClaimsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExpenseClaims: t.procedure
    .input(Schema.toStandardSchemaV1(ExpenseClaimsSchema))
    .output(Schema.toStandardSchemaV1(ExpenseClaimsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExpenseClaimsExpenseClaimID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ExpenseClaimID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpenseClaimsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExpenseClaimsExpenseClaimID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ExpenseClaimID: Schema.String.check(Schema.isUUID()),
          ExpenseClaims: Schema.optionalKey(Schema.Array(ExpenseClaimSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpenseClaimsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExpenseClaimsExpenseClaimIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ExpenseClaimID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExpenseClaimsExpenseClaimIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ExpenseClaimID: Schema.String.check(Schema.isUUID()),
          HistoryRecords: Schema.optionalKey(Schema.Array(HistoryRecordSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

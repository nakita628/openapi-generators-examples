import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ExpenseClaimSchema,
  ExpenseClaimsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
} from '../components'

const t = initTRPC.create()

export const ExpenseClaimsRouter = t.router({
  getExpenseClaims: t.procedure
    .input(z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }))
    .output(ExpenseClaimsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExpenseClaims: t.procedure
    .input(ExpenseClaimsSchema)
    .output(ExpenseClaimsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExpenseClaimsExpenseClaimID: t.procedure
    .input(z.object({ ExpenseClaimID: z.uuid() }))
    .output(ExpenseClaimsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExpenseClaimsExpenseClaimID: t.procedure
    .input(
      z.object({
        ExpenseClaimID: z.uuid(),
        ExpenseClaims: z.array(ExpenseClaimSchema).exactOptional(),
      }),
    )
    .output(ExpenseClaimsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExpenseClaimsExpenseClaimIDHistory: t.procedure
    .input(z.object({ ExpenseClaimID: z.uuid() }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExpenseClaimsExpenseClaimIDHistory: t.procedure
    .input(
      z.object({
        ExpenseClaimID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
      }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

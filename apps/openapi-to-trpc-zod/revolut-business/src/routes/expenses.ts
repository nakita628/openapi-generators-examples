import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ExpenseSchema, ExpensesSchema } from '../components'

const t = initTRPC.create()

export const expensesRouter = t.router({
  getExpenses: t.procedure
    .input(
      z.object({
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        count: z.int().min(1).max(500).default(100).exactOptional(),
        state: z
          .enum([
            'missing_info',
            'awaiting_review',
            'reverted',
            'pending_reimbursement',
            'refund_requested',
            'refunded',
            'approved',
            'rejected',
          ])
          .exactOptional(),
        transaction_type: z
          .enum([
            'atm',
            'card_payment',
            'fee',
            'transfer',
            'external',
            'mileage_reimbursement',
            'rev_payment',
          ])
          .exactOptional(),
      }),
    )
    .output(ExpensesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExpensesExpenseId: t.procedure
    .input(z.object({ expense_id: z.uuid() }))
    .output(ExpenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExpensesExpenseIdReceiptsReceiptIdContent: t.procedure
    .input(z.object({ expense_id: z.uuid(), receipt_id: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ExpenseSchema, ExpensesSchema } from '../components'

const t = initTRPC.create()

export const expensesRouter = t.router({
  getExpenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          state: Schema.optionalKey(
            Schema.Literals([
              'missing_info',
              'awaiting_review',
              'reverted',
              'pending_reimbursement',
              'refund_requested',
              'refunded',
              'approved',
              'rejected',
            ]),
          ),
          transaction_type: Schema.optionalKey(
            Schema.Literals([
              'atm',
              'card_payment',
              'fee',
              'transfer',
              'external',
              'mileage_reimbursement',
              'rev_payment',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpensesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExpensesExpenseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ expense_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpenseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExpensesExpenseIdReceiptsReceiptIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expense_id: Schema.String.check(Schema.isUUID()),
          receipt_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

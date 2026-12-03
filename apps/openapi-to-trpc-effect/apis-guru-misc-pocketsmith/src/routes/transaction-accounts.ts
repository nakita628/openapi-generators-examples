import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TransactionAccountSchema, TransactionSchema } from '../components'

const t = initTRPC.create()

export const transactionAccountsRouter = t.router({
  getTransactionAccountsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(TransactionAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransactionAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          institution_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The unique identifier of a new institution for the transaction account.',
              jsonSchemaExamples: [42],
            }),
          ),
          starting_balance: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The starting balance amount of the transaction account.',
              jsonSchemaExamples: [3547.45],
            }),
          ),
          starting_balance_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The starting balance date of the transaction account.',
              jsonSchemaExamples: ['2015-03-15'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionAccountsIdTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          updated_since: Schema.optionalKey(Schema.String),
          uncategorised: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          type: Schema.optionalKey(Schema.Literals(['debit', 'credit'])),
          needs_review: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransactionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionAccountsIdTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          amount: Schema.Number.annotate({
            description:
              'The amount of the transaction. A positive amount is a credit, and a negative amount is a debit.',
            jsonSchemaExamples: [11.5],
          }),
          category_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The unique identifier of a category for the transaction.',
              jsonSchemaExamples: [42],
            }),
          ),
          cheque_number: Schema.optionalKey(
            Schema.String.annotate({ description: 'A cheque number for the transaction.' }),
          ),
          date: Schema.String.annotate({
            description: 'The date when the transaction occurred.',
            jsonSchemaExamples: ['2018-02-27'],
          }),
          is_transfer: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the transaction should be indicated as a transfer.',
              jsonSchemaExamples: [false],
            }),
          ),
          labels: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A set of comma-separated labels for the transaction.',
              jsonSchemaExamples: ['lunch,mexican'],
            }),
          ),
          memo: Schema.optionalKey(
            Schema.String.annotate({ description: 'A memo for the transaction.' }),
          ),
          needs_review: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the transaction needs to be reviewed or not.',
              jsonSchemaExamples: [false],
            }),
          ),
          note: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A note for the transaction.',
              jsonSchemaExamples: ['I really enjoyed the loaded corn chips'],
            }),
          ),
          payee: Schema.String.annotate({
            description: 'The payee/merchant of the transaction.',
            jsonSchemaExamples: ['Tex Otago'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

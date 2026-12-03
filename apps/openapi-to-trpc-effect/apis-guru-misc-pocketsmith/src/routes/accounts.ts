import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountSchema, TransactionSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          currency_code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A new currency code for the account.',
              jsonSchemaExamples: ['NZD'],
            }),
          ),
          is_net_worth: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the account is a net worth account.',
              jsonSchemaExamples: [false],
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A new title for the account.',
              jsonSchemaExamples: ['Savings'],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'bank',
              'credits',
              'cash',
              'loans',
              'mortgage',
              'stocks',
              'vehicle',
              'property',
              'insurance',
              'other_asset',
              'other_liability',
            ]).annotate({ description: 'The type of the account.', jsonSchemaExamples: ['bank'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdTransactions: t.procedure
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
})

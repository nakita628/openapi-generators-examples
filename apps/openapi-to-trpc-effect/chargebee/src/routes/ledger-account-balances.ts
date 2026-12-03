import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { LedgerAccountBalanceSchema } from '../components'

const t = initTRPC.create()

export const ledgerAccountBalancesRouter = t.router({
  postLedgerAccountBalancesUpdateOverdraftLimit: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'A unique, immutable identifier for the [subscription](/docs/api/subscriptions/subscription-object#id) whose overdraft limit was changed. Echoes the value passed in the request.\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          unit_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'Identifier of the [credit unit](/docs/api/credit_units) linked to the subscription. Echoes the value passed in the request.\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          change_reason: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'The reason for this overdraft limit change. Echoes the value passed in the request. This field is omitted from the response when the request does not include it.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          overdraft_balance: Schema.Unknown.annotate({
            description:
              'The resulting [`overdraft_balance`](/docs/api/ledger_account_balances#overdraft_balance) for the subscription and credit unit, reflecting the newly applied limit.\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLedgerAccountBalances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          subscription_id: Schema.Struct({
            is: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ jsonSchemaExamples: [null] }),
            ),
          }).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          unit_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              ledger_account_balance: LedgerAccountBalanceSchema.annotate({
                description: 'Resource object representing ledger_account_balance',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

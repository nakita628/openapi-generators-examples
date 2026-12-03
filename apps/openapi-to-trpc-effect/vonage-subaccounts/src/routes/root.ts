import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ListBalanceTransfersResponseSchema,
  ListCreditTransfersResponseSchema,
  SubaccountCreateResponseSchema,
  SubaccountResponseSchema,
  SubaccountsAllResponseSchema,
  TransferBalanceResponseSchema,
  TransferCreditResponseSchema,
  TransferNumberResponseSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getApiKeyBalanceTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          start_date: Schema.String,
          end_date: Schema.optionalKey(Schema.String),
          subaccount: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBalanceTransfersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeyBalanceTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          amount: Schema.Number.annotate({ jsonSchemaExamples: ['123.45'] }),
          from: Schema.String.annotate({ jsonSchemaExamples: ['7c9738e6'] }),
          reference: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['This gets added to the audit log'] }),
          ),
          to: Schema.String.annotate({ jsonSchemaExamples: ['ad6dc56f'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferBalanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeyCreditTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          start_date: Schema.String,
          end_date: Schema.optionalKey(Schema.String),
          subaccount: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCreditTransfersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeyCreditTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          amount: Schema.Number.annotate({ jsonSchemaExamples: ['123.45'] }),
          from: Schema.String.annotate({ jsonSchemaExamples: ['7c9738e6'] }),
          reference: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['This gets added to the audit log'] }),
          ),
          to: Schema.String.annotate({ jsonSchemaExamples: ['ad6dc56f'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferCreditResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeySubaccounts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(SubaccountsAllResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeySubaccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 80, {
              expected: 'a string of at most 80 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['Subaccount department A'] }),
          secret: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Password123'] }),
          ),
          use_primary_account_balance: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [false] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubaccountCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeySubaccountsSubaccountKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.String, subaccount_key: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubaccountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiKeySubaccountsSubaccountKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          subaccount_key: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Subaccount department B'] }),
          ),
          suspended: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          use_primary_account_balance: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubaccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeyTransferNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['GB'] })),
          from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['7c9738e6'] })),
          number: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: ['23507703696'] }),
          ),
          to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ad6dc56f'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferNumberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

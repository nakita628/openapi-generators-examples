import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BankAccountCreatePlainSchema,
  BankAccountCreateTokenSchema,
  BankAccountSchema,
  ContactObjectSchema,
  ResourceCustomFieldsSchema,
} from '../components'

const t = initTRPC.create()

export const bankAccountsRouter = t.router({
  getBankAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
          filter: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BankAccountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([BankAccountCreateTokenSchema, BankAccountCreatePlainSchema]),
      ),
    )
    .output(Schema.toStandardSchemaV1(BankAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BankAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBankAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          body: Schema.Union([BankAccountCreateTokenSchema, BankAccountCreatePlainSchema]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BankAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBankAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          accountType: Schema.optionalKey(
            Schema.Literals(['checking', 'savings', 'other']).annotate({
              description: "Bank's account type.",
            }),
          ),
          bankName: Schema.optionalKey(Schema.String.annotate({ description: "Bank's name." })),
          billingAddress: Schema.optionalKey(
            ContactObjectSchema.annotate({ description: 'The billing address.' }),
          ),
          customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BankAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankAccountsIdDeactivation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BankAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

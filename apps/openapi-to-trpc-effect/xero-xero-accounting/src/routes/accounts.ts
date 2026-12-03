import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountSchema, AccountsSchema, AttachmentsSchema } from '../components'

const t = initTRPC.create()

export const AccountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(AccountSchema))
    .output(Schema.toStandardSchemaV1(AccountsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ AccountID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(AccountsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AccountID: Schema.String.check(Schema.isUUID()),
          Accounts: Schema.optionalKey(Schema.Array(AccountSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ AccountID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(AccountsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIDAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ AccountID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(AttachmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIDAttachmentsAttachmentID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AccountID: Schema.String.check(Schema.isUUID()),
          AttachmentID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIDAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ AccountID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIDAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ AccountID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIDAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ AccountID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const userAccountsRouter = t.router({
  getUserAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountsUserAccountId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userAccountId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserAccountsUserAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userAccountId: Schema.String,
          userId: Schema.String,
          email: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserAccountsUserAccountId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userAccountId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserAccountsUserAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userAccountId: Schema.String,
          userId: Schema.String,
          email: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

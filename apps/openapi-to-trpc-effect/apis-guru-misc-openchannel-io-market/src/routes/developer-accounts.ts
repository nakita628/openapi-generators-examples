import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const developerAccountsRouter = t.router({
  getDeveloperAccounts: t.procedure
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
  getDeveloperAccountsDeveloperAccountId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ developerAccountId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeveloperAccountsDeveloperAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          developerAccountId: Schema.String,
          developerId: Schema.String,
          email: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeveloperAccountsDeveloperAccountId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ developerAccountId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeveloperAccountsDeveloperAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          developerAccountId: Schema.String,
          developerId: Schema.String,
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

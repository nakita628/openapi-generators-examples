import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const oauth2Router = t.router({
  getOauth2IdpNameLogin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idp_name: Schema.String.check(
            Schema.isPattern(/[a-z0-9_]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          returnUrl: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth2IdpNameLogin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idp_name: Schema.String.check(
            Schema.isPattern(/[a-z0-9_]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          returnUrl: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2IdpNameTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idp_name: Schema.String.check(
            Schema.isPattern(/[a-z0-9_]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          state: Schema.String,
          code: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          error: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          error_description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

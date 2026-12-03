import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  InlineResponse2011Schema,
  InlineResponse201Schema,
  InlineResponse202Schema,
} from '../components'

const t = initTRPC.create()

export const authenticationRouter = t.router({
  putAuthenticationAppkey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ app_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(InlineResponse202Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticationAppkey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          password: Schema.String,
          supportsYubikey: Schema.Boolean,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InlineResponse201Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticationAppkey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_key: Schema.String, comments: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InlineResponse202Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationAuthkey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          password: Schema.String,
          otp: Schema.optionalKey(Schema.String),
          deviceName: Schema.optionalKey(Schema.String),
          identifierForVendor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InlineResponse2011Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticationAuthkey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ auth_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(InlineResponse202Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticationAuthkey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          password: Schema.String,
          otp: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InlineResponse2011Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticationAuthkey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ auth_key: Schema.String, comments: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InlineResponse202Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationVerifyotp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ otp: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

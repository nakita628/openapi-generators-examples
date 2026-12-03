import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InlineResponse2011Schema, InlineResponse202Schema } from '../components'

const t = initTRPC.create()

export const authkeyRouter = t.router({
  getAuthkey: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthkey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ auth_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(InlineResponse202Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthkey: t.procedure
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
  patchAuthkey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ auth_key: Schema.String, comments: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InlineResponse202Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

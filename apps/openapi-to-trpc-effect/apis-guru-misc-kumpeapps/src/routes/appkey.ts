import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InlineResponse201Schema, InlineResponse202Schema } from '../components'

const t = initTRPC.create()

export const appkeyRouter = t.router({
  putAppkey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ app_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(InlineResponse202Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppkey: t.procedure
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
  patchAppkey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_key: Schema.String, comments: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InlineResponse202Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

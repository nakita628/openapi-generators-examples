import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccessTokenResponseSchemaSchema,
  GoTrueSecuritySchema,
  UserSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const signupRouter = t.router({
  postSignup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ),
          phone: Schema.optionalKey(Schema.String),
          channel: Schema.optionalKey(Schema.Literals(['sms', 'whatsapp'])),
          password: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(Schema.Struct({})),
          code_challenge: Schema.optionalKey(Schema.String),
          code_challenge_method: Schema.optionalKey(Schema.Literals(['plain', 's256'])),
          gotrue_meta_security: Schema.optionalKey(GoTrueSecuritySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Union([AccessTokenResponseSchemaSchema, UserSchemaSchema])),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

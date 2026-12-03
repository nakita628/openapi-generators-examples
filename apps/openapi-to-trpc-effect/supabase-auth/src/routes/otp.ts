import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GoTrueSecuritySchema } from '../components'

const t = initTRPC.create()

export const otpRouter = t.router({
  postOtp: t.procedure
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
          create_user: Schema.optionalKey(Schema.Boolean),
          data: Schema.optionalKey(Schema.Struct({})),
          code_challenge_method: Schema.optionalKey(Schema.Literals(['s256', 'plain'])),
          code_challenge: Schema.optionalKey(Schema.String),
          gotrue_meta_security: Schema.optionalKey(GoTrueSecuritySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

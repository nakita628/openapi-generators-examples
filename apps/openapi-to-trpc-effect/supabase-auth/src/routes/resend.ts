import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GoTrueSecuritySchema } from '../components'

const t = initTRPC.create()

export const resendRouter = t.router({
  postResend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'Applicable only if `type` is with regards to an email address.\n',
            }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Applicable only if `type` is with regards to an phone number.\n',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['signup', 'email_change', 'sms', 'phone_change']),
          ),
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

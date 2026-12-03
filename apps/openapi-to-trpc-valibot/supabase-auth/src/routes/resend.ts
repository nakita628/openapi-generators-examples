import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GoTrueSecuritySchema } from '../components'

const t = initTRPC.create()

export const resendRouter = t.router({
  postResend: t.procedure
    .input(
      v.partial(
        v.object({
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Applicable only if `type` is with regards to an email address.\n'),
          ),
          phone: v.pipe(
            v.string(),
            v.description('Applicable only if `type` is with regards to an phone number.\n'),
          ),
          type: v.picklist(['signup', 'email_change', 'sms', 'phone_change']),
          gotrue_meta_security: GoTrueSecuritySchema,
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          message_id: v.pipe(
            v.string(),
            v.description(
              'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GoTrueSecuritySchema } from '../components'

const t = initTRPC.create()

export const otpRouter = t.router({
  postOtp: t.procedure
    .input(
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.email()),
          phone: v.string(),
          channel: v.picklist(['sms', 'whatsapp']),
          create_user: v.boolean(),
          data: v.object({}),
          code_challenge_method: v.picklist(['s256', 'plain']),
          code_challenge: v.string(),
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

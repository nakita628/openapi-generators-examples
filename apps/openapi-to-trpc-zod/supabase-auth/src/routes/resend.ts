import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GoTrueSecuritySchema } from '../components'

const t = initTRPC.create()

export const resendRouter = t.router({
  postResend: t.procedure
    .input(
      z.object({
        email: z
          .email()
          .meta({ description: 'Applicable only if `type` is with regards to an email address.\n' })
          .exactOptional(),
        phone: z
          .string()
          .meta({ description: 'Applicable only if `type` is with regards to an phone number.\n' })
          .exactOptional(),
        type: z.enum(['signup', 'email_change', 'sms', 'phone_change']).exactOptional(),
        gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        message_id: z
          .string()
          .meta({
            description:
              'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GoTrueSecuritySchema } from '../components'

const t = initTRPC.create()

export const otpRouter = t.router({
  postOtp: t.procedure
    .input(
      z.object({
        email: z.email().exactOptional(),
        phone: z.string().exactOptional(),
        channel: z.enum(['sms', 'whatsapp']).exactOptional(),
        create_user: z.boolean().exactOptional(),
        data: z.object({}).exactOptional(),
        code_challenge_method: z.enum(['s256', 'plain']).exactOptional(),
        code_challenge: z.string().exactOptional(),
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

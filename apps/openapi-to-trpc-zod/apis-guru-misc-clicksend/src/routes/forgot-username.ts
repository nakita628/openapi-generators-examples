import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const forgotUsernameRouter = t.router({
  putForgotUsername: t.procedure
    .input(
      z
        .object({
          country: z
            .string()
            .meta({
              description:
                'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
            })
            .exactOptional(),
          email: z
            .string()
            .meta({ description: 'Your email. This is required if phone_number is not present.' })
            .exactOptional(),
          phone_number: z
            .number()
            .meta({ description: 'Your phone number. This is required if email is not present.' })
            .exactOptional(),
        })
        .meta({ examples: [{ country: 'US', phone_number: '3108147982' }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

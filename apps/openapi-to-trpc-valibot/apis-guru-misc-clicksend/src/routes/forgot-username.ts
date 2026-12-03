import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const forgotUsernameRouter = t.router({
  putForgotUsername: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            country: v.pipe(
              v.string(),
              v.description(
                'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
              ),
            ),
            email: v.pipe(
              v.string(),
              v.description('Your email. This is required if phone_number is not present.'),
            ),
            phone_number: v.pipe(
              v.number(),
              v.description('Your phone number. This is required if email is not present.'),
            ),
          }),
        ),
        v.metadata({ examples: [{ country: 'US', phone_number: '3108147982' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

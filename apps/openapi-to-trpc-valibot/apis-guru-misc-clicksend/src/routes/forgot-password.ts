import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const forgotPasswordRouter = t.router({
  putForgotPassword: t.procedure
    .input(
      v.pipe(
        v.object({ username: v.pipe(v.string(), v.description('Your username.')) }),
        v.metadata({ examples: [{ username: '0F6pKiiuca' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putForgotPasswordVerify: t.procedure
    .input(
      v.pipe(
        v.object({
          activation_token: v.pipe(v.string(), v.description('Your email activation token.')),
          password: v.pipe(v.string(), v.description('Your new password.')),
          subaccount_id: v.pipe(v.number(), v.description('Your subaccount id.')),
        }),
        v.metadata({
          examples: [
            {
              activation_token: '9C648BAD-EB7F-4E7E-96BC-B433140C4F1F',
              password: '0F6pKiiuca',
              subaccount_id: 54,
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

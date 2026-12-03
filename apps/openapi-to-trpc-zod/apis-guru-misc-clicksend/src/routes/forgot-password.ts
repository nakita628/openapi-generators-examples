import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const forgotPasswordRouter = t.router({
  putForgotPassword: t.procedure
    .input(
      z
        .object({ username: z.string().meta({ description: 'Your username.' }) })
        .meta({ examples: [{ username: '0F6pKiiuca' }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putForgotPasswordVerify: t.procedure
    .input(
      z
        .object({
          activation_token: z.string().meta({ description: 'Your email activation token.' }),
          password: z.string().meta({ description: 'Your new password.' }),
          subaccount_id: z.number().meta({ description: 'Your subaccount id.' }),
        })
        .meta({
          examples: [
            {
              activation_token: '9C648BAD-EB7F-4E7E-96BC-B433140C4F1F',
              password: '0F6pKiiuca',
              subaccount_id: 54,
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

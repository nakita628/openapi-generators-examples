import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmailTokenSchema, PasswordSchema } from '../components'

const t = initTRPC.create()

export const setpasswordRouter = t.router({
  postSetpassword: t.procedure
    .input(
      z.object({
        confpassword: z.intersection(
          z.any().meta({ description: 'New user password (confirmation)' }),
          PasswordSchema,
        ),
        password: z.intersection(
          z.any().meta({ description: 'New user password' }),
          PasswordSchema,
        ),
        token: EmailTokenSchema,
      }),
    )
    .output(z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

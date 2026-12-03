import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PasswordSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const profileRouter = t.router({
  getProfile: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        length: z.int().default(10).exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProfileChangePassword: t.procedure
    .input(
      z.object({
        confpassword: z.intersection(
          z.any().meta({ description: 'New user password (confirmation)' }),
          PasswordSchema,
        ),
        current_password: z.intersection(
          z.any().meta({ description: 'Current user password' }),
          PasswordSchema,
        ),
        password: z.intersection(
          z.any().meta({ description: 'New user password' }),
          PasswordSchema,
        ),
      }),
    )
    .output(z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

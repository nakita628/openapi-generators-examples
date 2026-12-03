import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const changePasswordRouter = t.router({
  postChangePassword: t.procedure
    .input(
      z.object({
        old_password: z
          .string()
          .meta({ description: 'The old (current) password', examples: ['hunter3'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'The new password', examples: ['hunter4'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

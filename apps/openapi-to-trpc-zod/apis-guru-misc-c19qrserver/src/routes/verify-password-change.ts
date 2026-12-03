import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const verifyPasswordChangeRouter = t.router({
  postVerifyPasswordChange: t.procedure
    .input(
      z.object({
        guid: z
          .string()
          .meta({
            description: 'The password reset code',
            examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'The new password', examples: ['hunter3'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

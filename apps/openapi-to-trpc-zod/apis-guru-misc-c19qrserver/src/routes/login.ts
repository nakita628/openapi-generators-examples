import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LoginResponseSchema } from '../components'

const t = initTRPC.create()

export const loginRouter = t.router({
  postLogin: t.procedure
    .input(
      z.object({
        email: z
          .string()
          .meta({ examples: ['aijaz@example.org'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ examples: ['hunter2'] })
          .exactOptional(),
        source: z.enum(['iOS', 'android', 'web']).exactOptional(),
      }),
    )
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const checkCodeRouter = t.router({
  postCheckCode: t.procedure
    .input(
      z.object({
        code: z.string().default('123456').exactOptional(),
        email: z.string().default('test@test.com').exactOptional(),
      }),
    )
    .output(z.object({ message: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

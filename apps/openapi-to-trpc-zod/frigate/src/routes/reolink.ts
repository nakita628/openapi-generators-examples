import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const reolinkRouter = t.router({
  getReolinkDetect: t.procedure
    .input(
      z.object({
        host: z.string().default('').exactOptional(),
        username: z.string().default('').exactOptional(),
        password: z.string().default('').exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

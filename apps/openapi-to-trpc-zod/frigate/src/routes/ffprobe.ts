import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ffprobeRouter = t.router({
  getFfprobe: t.procedure
    .input(
      z.object({
        paths: z.string().default('').exactOptional(),
        detailed: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFfprobeSnapshot: t.procedure
    .input(
      z.object({
        url: z.string().default('').exactOptional(),
        timeout: z.int().default(10).exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

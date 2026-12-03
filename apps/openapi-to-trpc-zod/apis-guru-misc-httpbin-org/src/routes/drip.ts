import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const dripRouter = t.router({
  getDrip: t.procedure
    .input(
      z.object({
        duration: z.number().default(2).exactOptional(),
        numbytes: z.int().default(10).exactOptional(),
        code: z.int().default(200).exactOptional(),
        delay: z.number().default(2).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

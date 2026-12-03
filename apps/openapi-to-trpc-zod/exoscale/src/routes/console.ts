import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const consoleRouter = t.router({
  getConsoleId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({
        url: z.string().exactOptional(),
        host: z.string().exactOptional(),
        path: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

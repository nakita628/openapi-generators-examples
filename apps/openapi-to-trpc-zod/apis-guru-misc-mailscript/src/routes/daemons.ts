import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const daemonsRouter = t.router({
  getDaemonsDaemonToken: t.procedure
    .input(z.object({ daemon: z.string() }))
    .output(z.object({ token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

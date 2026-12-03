import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const scriptsURouter = t.router({
  getScriptsUTokenedRawWorkspaceTokenPath: t.procedure
    .input(z.object({ workspace: z.string(), token: z.string(), path: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

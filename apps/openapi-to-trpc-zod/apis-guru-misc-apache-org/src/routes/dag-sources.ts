import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const dagSourcesRouter = t.router({
  getDagSourcesFileToken: t.procedure
    .input(z.object({ file_token: z.string() }))
    .output(z.object({ content: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

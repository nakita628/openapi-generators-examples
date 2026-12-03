import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const restMethodFlickrTestEchoRouter = t.router({
  getRestMethodFlickrTestEcho: t.procedure
    .input(z.object({ api_key: z.string(), echo: z.string().exactOptional() }))
    .output(z.object({ echo: z.object({ _content: z.string().exactOptional() }).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

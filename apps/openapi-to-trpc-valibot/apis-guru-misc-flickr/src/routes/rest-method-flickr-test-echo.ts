import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const restMethodFlickrTestEchoRouter = t.router({
  getRestMethodFlickrTestEcho: t.procedure
    .input(v.object({ api_key: v.string(), echo: v.optional(v.string()) }))
    .output(v.partial(v.object({ echo: v.partial(v.object({ _content: v.string() })) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

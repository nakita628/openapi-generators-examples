import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const globalpageloadRouter = t.router({
  getGlobalpageload: t.procedure
    .input(v.object({ license: v.string(), origin: v.string(), url: v.string() }))
    .output(
      v.partial(
        v.object({
          Code: v.string(),
          Contents: v.string(),
          Credits: v.string(),
          Origin: v.string(),
          PageResponseStatus: v.string(),
          Seconds: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

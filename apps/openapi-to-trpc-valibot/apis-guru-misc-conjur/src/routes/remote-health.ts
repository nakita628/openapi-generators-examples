import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const remoteHealthRouter = t.router({
  getRemoteHealthRemote: t.procedure
    .input(v.object({ remote: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const bridgeDownloadFileRouter = t.router({
  getBridgeDownloadFile: t.procedure
    .input(v.object({ whitelabel: v.optional(v.boolean(), false) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

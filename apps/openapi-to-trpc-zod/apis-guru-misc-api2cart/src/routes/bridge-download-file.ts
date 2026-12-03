import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const bridgeDownloadFileRouter = t.router({
  getBridgeDownloadFile: t.procedure
    .input(z.object({ whitelabel: z.boolean().default(false).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const dbaasCaCertificateRouter = t.router({
  getDbaasCaCertificate: t.procedure
    .output(v.partial(v.object({ certificate: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

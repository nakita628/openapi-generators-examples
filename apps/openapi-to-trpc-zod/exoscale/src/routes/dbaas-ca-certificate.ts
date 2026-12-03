import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const dbaasCaCertificateRouter = t.router({
  getDbaasCaCertificate: t.procedure
    .output(z.object({ certificate: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

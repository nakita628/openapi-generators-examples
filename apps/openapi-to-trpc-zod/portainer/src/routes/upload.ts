import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const uploadRouter = t.router({
  postUploadTlsCertificate: t.procedure
    .input(z.object({ certificate: z.enum(['ca', 'cert', 'key']) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

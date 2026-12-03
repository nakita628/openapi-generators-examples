import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const uploadRouter = t.router({
  postUploadTlsCertificate: t.procedure
    .input(v.object({ certificate: v.picklist(['ca', 'cert', 'key']) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

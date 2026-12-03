import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const uploadRouter = t.router({
  postUploadTlsCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ certificate: Schema.Literals(['ca', 'cert', 'key']) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

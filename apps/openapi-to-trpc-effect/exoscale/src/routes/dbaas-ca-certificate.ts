import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const dbaasCaCertificateRouter = t.router({
  getDbaasCaCertificate: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ certificate: Schema.optionalKey(Schema.String) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

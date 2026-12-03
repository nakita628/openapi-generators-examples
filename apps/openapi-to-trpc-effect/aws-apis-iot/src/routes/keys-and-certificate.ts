import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateKeysAndCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const keysAndCertificateRouter = t.router({
  postKeysAndCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ setAsActive: Schema.optionalKey(Schema.Boolean) })),
    )
    .output(Schema.toStandardSchemaV1(CreateKeysAndCertificateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

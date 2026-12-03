import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SslCertificatesCertificateInformationSchema } from '../components'

const t = initTRPC.create()

export const sslRouter = t.router({
  getSslCertificates: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SslCertificatesCertificateInformationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

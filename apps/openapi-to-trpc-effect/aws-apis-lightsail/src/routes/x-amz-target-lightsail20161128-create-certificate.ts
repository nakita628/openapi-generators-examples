import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateCertificateRequestSchema, CreateCertificateResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateCertificateRouter = t.router({
  postXAmzTargetLightsail20161128CreateCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCertificateRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCertificateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

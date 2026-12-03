import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterCertificateRequestSchema, RegisterCertificateResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416RegisterCertificateRouter = t.router({
  postXAmzTargetDirectoryService20150416RegisterCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterCertificateRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterCertificateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

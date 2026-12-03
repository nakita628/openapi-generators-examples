import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteCertificateRequestSchema, DeleteCertificateResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteCertificateRouter = t.router({
  postXAmzTargetLightsail20161128DeleteCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteCertificateRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteCertificateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

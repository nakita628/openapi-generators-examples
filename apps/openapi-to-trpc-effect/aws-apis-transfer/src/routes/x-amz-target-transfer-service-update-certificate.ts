import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateCertificateRequestSchema, UpdateCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceUpdateCertificateRouter = t.router({
  postXAmzTargetTransferServiceUpdateCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateCertificateRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateCertificateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

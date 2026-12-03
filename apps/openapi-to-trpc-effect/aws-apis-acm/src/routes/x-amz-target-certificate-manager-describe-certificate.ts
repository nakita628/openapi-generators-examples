import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeCertificateRequestSchema, DescribeCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerDescribeCertificateRouter = t.router({
  postXAmzTargetCertificateManagerDescribeCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeCertificateRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeCertificateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

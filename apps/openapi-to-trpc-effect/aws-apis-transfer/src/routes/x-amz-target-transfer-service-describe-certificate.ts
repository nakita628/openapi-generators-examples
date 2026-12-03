import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeCertificateRequestSchema, DescribeCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDescribeCertificateRouter = t.router({
  postXAmzTargetTransferServiceDescribeCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeCertificateRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeCertificateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

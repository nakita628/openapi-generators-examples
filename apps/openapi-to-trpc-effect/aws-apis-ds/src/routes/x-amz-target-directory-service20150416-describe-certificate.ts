import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeCertificateRequestSchema, DescribeCertificateResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeCertificateRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeCertificateRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeCertificateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

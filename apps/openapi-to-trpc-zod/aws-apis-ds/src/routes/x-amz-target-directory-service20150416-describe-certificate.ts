import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeCertificateRequestSchema, DescribeCertificateResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeCertificateRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeCertificate: t.procedure
    .input(DescribeCertificateRequestSchema)
    .output(DescribeCertificateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

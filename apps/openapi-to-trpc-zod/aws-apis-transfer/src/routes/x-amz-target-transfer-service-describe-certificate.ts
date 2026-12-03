import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeCertificateRequestSchema, DescribeCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDescribeCertificateRouter = t.router({
  postXAmzTargetTransferServiceDescribeCertificate: t.procedure
    .input(DescribeCertificateRequestSchema)
    .output(DescribeCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

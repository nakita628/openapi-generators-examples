import { initTRPC, TRPCError } from '@trpc/server'
import { RegisterCertificateRequestSchema, RegisterCertificateResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416RegisterCertificateRouter = t.router({
  postXAmzTargetDirectoryService20150416RegisterCertificate: t.procedure
    .input(RegisterCertificateRequestSchema)
    .output(RegisterCertificateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

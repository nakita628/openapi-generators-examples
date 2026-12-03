import { initTRPC, TRPCError } from '@trpc/server'
import { CreateCertificateRequestSchema, CreateCertificateResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateCertificateRouter = t.router({
  postXAmzTargetLightsail20161128CreateCertificate: t.procedure
    .input(CreateCertificateRequestSchema)
    .output(CreateCertificateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

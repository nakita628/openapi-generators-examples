import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteCertificateRequestSchema, DeleteCertificateResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteCertificateRouter = t.router({
  postXAmzTargetLightsail20161128DeleteCertificate: t.procedure
    .input(DeleteCertificateRequestSchema)
    .output(DeleteCertificateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

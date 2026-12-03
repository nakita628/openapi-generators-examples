import { initTRPC, TRPCError } from '@trpc/server'
import { GetCertificatesRequestSchema, GetCertificatesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetCertificatesRouter = t.router({
  postXAmzTargetLightsail20161128GetCertificates: t.procedure
    .input(GetCertificatesRequestSchema)
    .output(GetCertificatesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

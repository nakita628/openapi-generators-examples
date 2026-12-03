import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetCertificateAuthorityCsrRequestSchema,
  GetCertificateAuthorityCsrResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCAGetCertificateAuthorityCsrRouter = t.router({
  postXAmzTargetACMPrivateCAGetCertificateAuthorityCsr: t.procedure
    .input(GetCertificateAuthorityCsrRequestSchema)
    .output(GetCertificateAuthorityCsrResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

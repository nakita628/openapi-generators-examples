import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetCertificateAuthorityCsrRequestSchema,
  GetCertificateAuthorityCsrResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCAGetCertificateAuthorityCsrRouter = t.router({
  postXAmzTargetACMPrivateCAGetCertificateAuthorityCsr: t.procedure
    .input(Schema.toStandardSchemaV1(GetCertificateAuthorityCsrRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCertificateAuthorityCsrResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateCertificateAuthorityAuditReportRequestSchema,
  CreateCertificateAuthorityAuditReportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCACreateCertificateAuthorityAuditReportRouter = t.router({
  postXAmzTargetACMPrivateCACreateCertificateAuthorityAuditReport: t.procedure
    .input(CreateCertificateAuthorityAuditReportRequestSchema)
    .output(CreateCertificateAuthorityAuditReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

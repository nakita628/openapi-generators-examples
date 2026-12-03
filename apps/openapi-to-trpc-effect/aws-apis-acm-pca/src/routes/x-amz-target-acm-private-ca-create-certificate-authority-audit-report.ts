import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateCertificateAuthorityAuditReportRequestSchema,
  CreateCertificateAuthorityAuditReportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCACreateCertificateAuthorityAuditReportRouter = t.router({
  postXAmzTargetACMPrivateCACreateCertificateAuthorityAuditReport: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCertificateAuthorityAuditReportRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCertificateAuthorityAuditReportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

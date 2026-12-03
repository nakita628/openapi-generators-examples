import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeCertificateAuthorityAuditReportRequestSchema,
  DescribeCertificateAuthorityAuditReportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReportRouter = t.router({
  postXAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReport: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeCertificateAuthorityAuditReportRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeCertificateAuthorityAuditReportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

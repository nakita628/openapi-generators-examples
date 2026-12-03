import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CertificateBundleSchema,
  CertificateDetailV2Schema,
  CertificateSchema,
  CertificateSummariesV2Schema,
  DomainVerificationDetailSchema,
  DomainVerificationSummarySchema,
  ExternalAccountBindingSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Certificates: t.procedure
    .input(v.object({ entitlementId: v.string(), latest: v.optional(v.boolean(), true) }))
    .output(v.array(CertificateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CertificatesDownload: t.procedure
    .input(v.object({ entitlementId: v.string() }))
    .output(CertificateBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdCertificates: t.procedure
    .input(
      v.object({
        customerId: v.string(),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(CertificateSummariesV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdCertificatesAcmeExternalAccountBinding: t.procedure
    .input(v.object({ customerId: v.string() }))
    .output(ExternalAccountBindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdCertificatesCertificateId: t.procedure
    .input(v.object({ customerId: v.string(), certificateId: v.string() }))
    .output(CertificateDetailV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdCertificatesCertificateIdDomainVerifications: t.procedure
    .input(v.object({ customerId: v.string(), certificateId: v.string() }))
    .output(v.array(DomainVerificationSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomain: t.procedure
    .input(v.object({ customerId: v.string(), certificateId: v.string(), domain: v.string() }))
    .output(DomainVerificationDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(
      z.object({ entitlementId: z.string(), latest: z.boolean().default(true).exactOptional() }),
    )
    .output(z.array(CertificateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CertificatesDownload: t.procedure
    .input(z.object({ entitlementId: z.string() }))
    .output(CertificateBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdCertificates: t.procedure
    .input(
      z.object({
        customerId: z.string(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(CertificateSummariesV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdCertificatesAcmeExternalAccountBinding: t.procedure
    .input(z.object({ customerId: z.string() }))
    .output(ExternalAccountBindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdCertificatesCertificateId: t.procedure
    .input(z.object({ customerId: z.string(), certificateId: z.string() }))
    .output(CertificateDetailV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdCertificatesCertificateIdDomainVerifications: t.procedure
    .input(z.object({ customerId: z.string(), certificateId: z.string() }))
    .output(z.array(DomainVerificationSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomain: t.procedure
    .input(z.object({ customerId: z.string(), certificateId: z.string(), domain: z.string() }))
    .output(DomainVerificationDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

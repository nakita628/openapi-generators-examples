import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entitlementId: Schema.String,
          latest: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CertificateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CertificatesDownload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ entitlementId: Schema.String })))
    .output(Schema.toStandardSchemaV1(CertificateBundleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdCertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String,
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificateSummariesV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdCertificatesAcmeExternalAccountBinding: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ExternalAccountBindingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdCertificatesCertificateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: Schema.String, certificateId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificateDetailV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdCertificatesCertificateIdDomainVerifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: Schema.String, certificateId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DomainVerificationSummarySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String,
          certificateId: Schema.String,
          domain: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DomainVerificationDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

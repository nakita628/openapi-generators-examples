import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ArrayOfCertificateActionSchema,
  CertificateBundleSchema,
  CertificateCallbackSchema,
  CertificateCreateSchema,
  CertificateEmailHistorySchema,
  CertificateIdentifierSchema,
  CertificateSchema,
  CertificateSiteSealSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Certificates: t.procedure
    .input(CertificateCreateSchema)
    .output(CertificateIdentifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesValidate: t.procedure.input(CertificateCreateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CertificatesCertificateId: t.procedure
    .input(z.object({ certificateId: z.string() }))
    .output(CertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CertificatesCertificateIdActions: t.procedure
    .input(z.object({ certificateId: z.string() }))
    .output(ArrayOfCertificateActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CertificatesCertificateIdCallback: t.procedure
    .input(z.object({ certificateId: z.string() }))
    .output(CertificateCallbackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CertificatesCertificateIdCallback: t.procedure
    .input(z.object({ certificateId: z.string(), callbackUrl: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CertificatesCertificateIdCallback: t.procedure
    .input(z.object({ certificateId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdCancel: t.procedure
    .input(z.object({ certificateId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CertificatesCertificateIdDownload: t.procedure
    .input(z.object({ certificateId: z.string() }))
    .output(CertificateBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CertificatesCertificateIdEmailHistory: t.procedure
    .input(z.object({ certificateId: z.string() }))
    .output(CertificateEmailHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdEmailResendEmailAddress: t.procedure
    .input(z.object({ certificateId: z.string(), emailAddress: z.string() }))
    .output(CertificateEmailHistorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdEmailEmailIdResend: t.procedure
    .input(z.object({ certificateId: z.string(), emailId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdEmailEmailIdResendEmailAddress: t.procedure
    .input(z.object({ certificateId: z.string(), emailId: z.string(), emailAddress: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdReissue: t.procedure
    .input(
      z.object({
        certificateId: z.string(),
        callbackUrl: z
          .string()
          .meta({
            description:
              'Required if client would like to receive stateful action via callback during certificate lifecyle',
          })
          .exactOptional(),
        commonName: z
          .string()
          .default('Existing common name')
          .meta({ description: 'The common name of certificate to be secured' })
          .exactOptional(),
        csr: z
          .string()
          .default('Existing CSR')
          .meta({ description: 'Certificate Signing Request.' })
          .exactOptional(),
        delayExistingRevoke: z
          .int()
          .max(168)
          .default(72)
          .meta({
            description:
              'In hours, time to delay revoking existing certificate after issuance of new certificate. If revokeExistingCertOnIssuance is enabled, this value will be ignored',
          })
          .exactOptional(),
        forceDomainRevetting: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'Optional field. Domain verification will be required for each domain listed here. Specify a value of * to indicate that all domains associated with the request should have their domain information reverified.',
          })
          .exactOptional(),
        rootType: z
          .enum(['GODADDY_SHA_1', 'GODADDY_SHA_2', 'STARFIELD_SHA_1', 'STARFIELD_SHA_2'])
          .default('GODADDY_SHA_1')
          .meta({
            description:
              'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
          })
          .exactOptional(),
        subjectAlternativeNames: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'Only used for UCC products. An array of subject alternative names to include in certificate.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdRenew: t.procedure
    .input(
      z.object({
        certificateId: z.string(),
        callbackUrl: z
          .string()
          .meta({
            description:
              'Required if client would like to receive stateful actions via callback during certificate lifecyle',
          })
          .exactOptional(),
        commonName: z
          .string()
          .default('Existing common name')
          .meta({ description: 'The common name of certificate to be secured' })
          .exactOptional(),
        csr: z
          .string()
          .default('Existing CSR')
          .meta({ description: 'Certificate Signing Request.' })
          .exactOptional(),
        period: z
          .int()
          .default(0)
          .meta({
            description:
              'Number of years for certificate validity period, if different from previous certificate',
          })
          .exactOptional(),
        rootType: z
          .enum(['GODADDY_SHA_1', 'GODADDY_SHA_2', 'STARFIELD_SHA_1', 'STARFIELD_SHA_2'])
          .default('GODADDY_SHA_1')
          .meta({
            description:
              'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
          })
          .exactOptional(),
        subjectAlternativeNames: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'Only used for UCC products. An array of subject alternative names to include in certificate. Not including a subject alternative name that was in the previous certificate will remove it from the renewed certificate.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdRevoke: t.procedure
    .input(
      z.object({
        certificateId: z.string(),
        reason: z
          .enum([
            'AFFILIATION_CHANGED',
            'CESSATION_OF_OPERATION',
            'KEY_COMPROMISE',
            'PRIVILEGE_WITHDRAWN',
            'SUPERSEDED',
          ])
          .meta({ description: 'Reason for revocation' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CertificatesCertificateIdSiteSeal: t.procedure
    .input(
      z.object({
        certificateId: z.string(),
        theme: z.enum(['DARK', 'LIGHT']).default('LIGHT').exactOptional(),
        locale: z.string().default('en').exactOptional(),
      }),
    )
    .output(CertificateSiteSealSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdVerifyDomainControl: t.procedure
    .input(z.object({ certificateId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

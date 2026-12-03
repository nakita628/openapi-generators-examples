import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ certificateId: v.string() }))
    .output(CertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CertificatesCertificateIdActions: t.procedure
    .input(v.object({ certificateId: v.string() }))
    .output(ArrayOfCertificateActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CertificatesCertificateIdCallback: t.procedure
    .input(v.object({ certificateId: v.string() }))
    .output(CertificateCallbackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CertificatesCertificateIdCallback: t.procedure
    .input(v.object({ certificateId: v.string(), callbackUrl: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CertificatesCertificateIdCallback: t.procedure
    .input(v.object({ certificateId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdCancel: t.procedure
    .input(v.object({ certificateId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CertificatesCertificateIdDownload: t.procedure
    .input(v.object({ certificateId: v.string() }))
    .output(CertificateBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CertificatesCertificateIdEmailHistory: t.procedure
    .input(v.object({ certificateId: v.string() }))
    .output(CertificateEmailHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdEmailResendEmailAddress: t.procedure
    .input(v.object({ certificateId: v.string(), emailAddress: v.string() }))
    .output(CertificateEmailHistorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdEmailEmailIdResend: t.procedure
    .input(v.object({ certificateId: v.string(), emailId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdEmailEmailIdResendEmailAddress: t.procedure
    .input(v.object({ certificateId: v.string(), emailId: v.string(), emailAddress: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdReissue: t.procedure
    .input(
      v.object({
        certificateId: v.string(),
        callbackUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required if client would like to receive stateful action via callback during certificate lifecyle',
            ),
          ),
        ),
        commonName: v.pipe(
          v.optional(v.string(), 'Existing common name'),
          v.description('The common name of certificate to be secured'),
        ),
        csr: v.pipe(
          v.optional(v.string(), 'Existing CSR'),
          v.description('Certificate Signing Request.'),
        ),
        delayExistingRevoke: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(168)), 72),
          v.description(
            'In hours, time to delay revoking existing certificate after issuance of new certificate. If revokeExistingCertOnIssuance is enabled, this value will be ignored',
          ),
        ),
        forceDomainRevetting: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'Optional field. Domain verification will be required for each domain listed here. Specify a value of * to indicate that all domains associated with the request should have their domain information reverified.',
            ),
          ),
        ),
        rootType: v.pipe(
          v.optional(
            v.picklist(['GODADDY_SHA_1', 'GODADDY_SHA_2', 'STARFIELD_SHA_1', 'STARFIELD_SHA_2']),
            'GODADDY_SHA_1',
          ),
          v.description(
            'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
          ),
        ),
        subjectAlternativeNames: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'Only used for UCC products. An array of subject alternative names to include in certificate.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdRenew: t.procedure
    .input(
      v.object({
        certificateId: v.string(),
        callbackUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required if client would like to receive stateful actions via callback during certificate lifecyle',
            ),
          ),
        ),
        commonName: v.pipe(
          v.optional(v.string(), 'Existing common name'),
          v.description('The common name of certificate to be secured'),
        ),
        csr: v.pipe(
          v.optional(v.string(), 'Existing CSR'),
          v.description('Certificate Signing Request.'),
        ),
        period: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description(
            'Number of years for certificate validity period, if different from previous certificate',
          ),
        ),
        rootType: v.pipe(
          v.optional(
            v.picklist(['GODADDY_SHA_1', 'GODADDY_SHA_2', 'STARFIELD_SHA_1', 'STARFIELD_SHA_2']),
            'GODADDY_SHA_1',
          ),
          v.description(
            'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
          ),
        ),
        subjectAlternativeNames: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'Only used for UCC products. An array of subject alternative names to include in certificate. Not including a subject alternative name that was in the previous certificate will remove it from the renewed certificate.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdRevoke: t.procedure
    .input(
      v.object({
        certificateId: v.string(),
        reason: v.pipe(
          v.picklist([
            'AFFILIATION_CHANGED',
            'CESSATION_OF_OPERATION',
            'KEY_COMPROMISE',
            'PRIVILEGE_WITHDRAWN',
            'SUPERSEDED',
          ]),
          v.description('Reason for revocation'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CertificatesCertificateIdSiteSeal: t.procedure
    .input(
      v.object({
        certificateId: v.string(),
        theme: v.optional(v.picklist(['DARK', 'LIGHT']), 'LIGHT'),
        locale: v.optional(v.string(), 'en'),
      }),
    )
    .output(CertificateSiteSealSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdVerifyDomainControl: t.procedure
    .input(v.object({ certificateId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

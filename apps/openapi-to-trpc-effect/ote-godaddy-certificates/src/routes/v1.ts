import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(CertificateCreateSchema))
    .output(Schema.toStandardSchemaV1(CertificateIdentifierSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesValidate: t.procedure
    .input(Schema.toStandardSchemaV1(CertificateCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CertificatesCertificateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String })))
    .output(Schema.toStandardSchemaV1(CertificateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CertificatesCertificateIdActions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ArrayOfCertificateActionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CertificatesCertificateIdCallback: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String })))
    .output(Schema.toStandardSchemaV1(CertificateCallbackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CertificatesCertificateIdCallback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ certificateId: Schema.String, callbackUrl: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CertificatesCertificateIdCallback: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CertificatesCertificateIdDownload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String })))
    .output(Schema.toStandardSchemaV1(CertificateBundleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CertificatesCertificateIdEmailHistory: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String })))
    .output(Schema.toStandardSchemaV1(CertificateEmailHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdEmailResendEmailAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ certificateId: Schema.String, emailAddress: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificateEmailHistorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdEmailEmailIdResend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ certificateId: Schema.String, emailId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdEmailEmailIdResendEmailAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateId: Schema.String,
          emailId: Schema.String,
          emailAddress: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdReissue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateId: Schema.String,
          callbackUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required if client would like to receive stateful action via callback during certificate lifecyle',
            }),
          ),
          commonName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Existing common name')),
          ).annotate({ description: 'The common name of certificate to be secured' }),
          csr: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Existing CSR')),
          ).annotate({ description: 'Certificate Signing Request.' }),
          delayExistingRevoke: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(168))
            .pipe(Schema.withDecodingDefault(Effect.succeed(72)))
            .annotate({
              description:
                'In hours, time to delay revoking existing certificate after issuance of new certificate. If revokeExistingCertOnIssuance is enabled, this value will be ignored',
            }),
          forceDomainRevetting: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'Optional field. Domain verification will be required for each domain listed here. Specify a value of * to indicate that all domains associated with the request should have their domain information reverified.',
              }),
          ),
          rootType: Schema.Literals([
            'GODADDY_SHA_1',
            'GODADDY_SHA_2',
            'STARFIELD_SHA_1',
            'STARFIELD_SHA_2',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('GODADDY_SHA_1')))
            .annotate({
              description:
                'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
            }),
          subjectAlternativeNames: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'Only used for UCC products. An array of subject alternative names to include in certificate.',
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdRenew: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateId: Schema.String,
          callbackUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required if client would like to receive stateful actions via callback during certificate lifecyle',
            }),
          ),
          commonName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Existing common name')),
          ).annotate({ description: 'The common name of certificate to be secured' }),
          csr: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Existing CSR')),
          ).annotate({ description: 'Certificate Signing Request.' }),
          period: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description:
                'Number of years for certificate validity period, if different from previous certificate',
            }),
          rootType: Schema.Literals([
            'GODADDY_SHA_1',
            'GODADDY_SHA_2',
            'STARFIELD_SHA_1',
            'STARFIELD_SHA_2',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('GODADDY_SHA_1')))
            .annotate({
              description:
                'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
            }),
          subjectAlternativeNames: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'Only used for UCC products. An array of subject alternative names to include in certificate. Not including a subject alternative name that was in the previous certificate will remove it from the renewed certificate.',
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdRevoke: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateId: Schema.String,
          reason: Schema.Literals([
            'AFFILIATION_CHANGED',
            'CESSATION_OF_OPERATION',
            'KEY_COMPROMISE',
            'PRIVILEGE_WITHDRAWN',
            'SUPERSEDED',
          ]).annotate({ description: 'Reason for revocation' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CertificatesCertificateIdSiteSeal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateId: Schema.String,
          theme: Schema.Literals(['DARK', 'LIGHT']).pipe(
            Schema.withDecodingDefault(Effect.succeed('LIGHT')),
          ),
          locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificateSiteSealSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CertificatesCertificateIdVerifyDomainControl: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

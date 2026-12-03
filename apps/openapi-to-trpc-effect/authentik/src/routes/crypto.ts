import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CertificateDataSchema,
  CertificateGenerationRequestSchema,
  CertificateKeyPairRequestSchema,
  CertificateKeyPairSchema,
  KeyTypeEnumSchema,
  PaginatedCertificateKeyPairListSchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const cryptoRouter = t.router({
  getCryptoCertificatekeypairs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          has_key: Schema.optionalKey(Schema.Boolean),
          key_type: Schema.optionalKey(
            Schema.Array(KeyTypeEnumSchema).annotate({
              description:
                "Filter by key algorithm type (RSA, EC, DSA, etc). Can be specified multiple times (e.g. '?key_type=rsa&key_type=ec')",
            }),
          ),
          managed: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedCertificateKeyPairListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCryptoCertificatekeypairs: t.procedure
    .input(Schema.toStandardSchemaV1(CertificateKeyPairRequestSchema))
    .output(Schema.toStandardSchemaV1(CertificateKeyPairSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCryptoCertificatekeypairsKpUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ kp_uuid: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(CertificateKeyPairSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCryptoCertificatekeypairsKpUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kp_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          certificate_data: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'PEM-encoded Certificate data', writeOnly: true }),
          key_data: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional Private Key. If this is set, you can use this keypair for encryption.',
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificateKeyPairSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCryptoCertificatekeypairsKpUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ kp_uuid: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCryptoCertificatekeypairsKpUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kp_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          certificate_data: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'PEM-encoded Certificate data', writeOnly: true }),
          ),
          key_data: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional Private Key. If this is set, you can use this keypair for encryption.',
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificateKeyPairSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCryptoCertificatekeypairsKpUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ kp_uuid: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCryptoCertificatekeypairsKpUuidViewCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          download: Schema.optionalKey(Schema.Boolean),
          kp_uuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificateDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCryptoCertificatekeypairsKpUuidViewPrivateKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          download: Schema.optionalKey(Schema.Boolean),
          kp_uuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificateDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCryptoCertificatekeypairsGenerate: t.procedure
    .input(Schema.toStandardSchemaV1(CertificateGenerationRequestSchema))
    .output(Schema.toStandardSchemaV1(CertificateKeyPairSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

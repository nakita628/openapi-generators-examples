import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          has_key: v.boolean(),
          key_type: v.pipe(
            v.array(KeyTypeEnumSchema),
            v.description(
              "Filter by key algorithm type (RSA, EC, DSA, etc). Can be specified multiple times (e.g. '?key_type=rsa&key_type=ec')",
            ),
          ),
          managed: v.string(),
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
        }),
      ),
    )
    .output(PaginatedCertificateKeyPairListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCryptoCertificatekeypairs: t.procedure
    .input(CertificateKeyPairRequestSchema)
    .output(CertificateKeyPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCryptoCertificatekeypairsKpUuid: t.procedure
    .input(
      v.object({
        kp_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CertificateKeyPairSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCryptoCertificatekeypairsKpUuid: t.procedure
    .input(
      v.object({
        kp_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        certificate_data: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('PEM-encoded Certificate data'),
          v.metadata({ writeOnly: true }),
        ),
        key_data: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional Private Key. If this is set, you can use this keypair for encryption.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(CertificateKeyPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCryptoCertificatekeypairsKpUuid: t.procedure
    .input(
      v.object({
        kp_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCryptoCertificatekeypairsKpUuid: t.procedure
    .input(
      v.object({
        kp_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        certificate_data: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('PEM-encoded Certificate data'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        key_data: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional Private Key. If this is set, you can use this keypair for encryption.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(CertificateKeyPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCryptoCertificatekeypairsKpUuidUsedBy: t.procedure
    .input(
      v.object({
        kp_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCryptoCertificatekeypairsKpUuidViewCertificate: t.procedure
    .input(
      v.object({
        download: v.optional(v.boolean()),
        kp_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CertificateDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCryptoCertificatekeypairsKpUuidViewPrivateKey: t.procedure
    .input(
      v.object({
        download: v.optional(v.boolean()),
        kp_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CertificateDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCryptoCertificatekeypairsGenerate: t.procedure
    .input(CertificateGenerationRequestSchema)
    .output(CertificateKeyPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

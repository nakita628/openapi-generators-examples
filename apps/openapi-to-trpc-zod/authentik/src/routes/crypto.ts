import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        has_key: z.boolean().exactOptional(),
        key_type: z
          .array(KeyTypeEnumSchema)
          .meta({
            description:
              "Filter by key algorithm type (RSA, EC, DSA, etc). Can be specified multiple times (e.g. '?key_type=rsa&key_type=ec')",
          })
          .exactOptional(),
        managed: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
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
    .input(z.object({ kp_uuid: z.uuid() }))
    .output(CertificateKeyPairSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCryptoCertificatekeypairsKpUuid: t.procedure
    .input(
      z.object({
        kp_uuid: z.uuid(),
        name: z.string().min(1),
        certificate_data: z
          .string()
          .min(1)
          .meta({ description: 'PEM-encoded Certificate data', writeOnly: true }),
        key_data: z
          .string()
          .meta({
            description:
              'Optional Private Key. If this is set, you can use this keypair for encryption.',
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(CertificateKeyPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCryptoCertificatekeypairsKpUuid: t.procedure
    .input(z.object({ kp_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCryptoCertificatekeypairsKpUuid: t.procedure
    .input(
      z.object({
        kp_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        certificate_data: z
          .string()
          .min(1)
          .meta({ description: 'PEM-encoded Certificate data', writeOnly: true })
          .exactOptional(),
        key_data: z
          .string()
          .meta({
            description:
              'Optional Private Key. If this is set, you can use this keypair for encryption.',
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(CertificateKeyPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCryptoCertificatekeypairsKpUuidUsedBy: t.procedure
    .input(z.object({ kp_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCryptoCertificatekeypairsKpUuidViewCertificate: t.procedure
    .input(z.object({ download: z.boolean().exactOptional(), kp_uuid: z.uuid() }))
    .output(CertificateDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCryptoCertificatekeypairsKpUuidViewPrivateKey: t.procedure
    .input(z.object({ download: z.boolean().exactOptional(), kp_uuid: z.uuid() }))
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

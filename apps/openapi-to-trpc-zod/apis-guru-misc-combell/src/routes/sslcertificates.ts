import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SslCertificateDetailSchema,
  SslCertificateFileFormatSchema,
  SslCertificateSchema,
} from '../components'

const t = initTRPC.create()

export const sslcertificatesRouter = t.router({
  getSslcertificates: t.procedure
    .input(
      z.object({
        skip: z
          .int32()
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .int32()
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(SslCertificateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSslcertificatesSha1Fingerprint: t.procedure
    .input(
      z.object({
        sha1_fingerprint: z
          .string()
          .meta({ description: 'The SHA-1 fingerprint of the certificate.' }),
        sha1Fingerprint: z.string(),
      }),
    )
    .output(SslCertificateDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSslcertificatesSha1FingerprintDownload: t.procedure
    .input(
      z.object({
        sha1_fingerprint: z
          .string()
          .meta({ description: 'The SHA-1 fingerprint of the certificate.' }),
        file_format: SslCertificateFileFormatSchema,
        password: z
          .string()
          .meta({ description: 'The password used to protect the certificate file.<br />' }),
        sha1Fingerprint: z.string(),
      }),
    )
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

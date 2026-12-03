import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  SslCertificateDetailSchema,
  SslCertificateFileFormatSchema,
  SslCertificateSchema,
} from '../components'

const t = initTRPC.create()

export const sslcertificatesRouter = t.router({
  getSslcertificates: t.procedure
    .input(
      v.partial(
        v.object({
          skip: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The number of items to skip in the resultset.'),
          ),
          take: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
            ),
          ),
        }),
      ),
    )
    .output(v.array(SslCertificateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSslcertificatesSha1Fingerprint: t.procedure
    .input(
      v.object({
        sha1_fingerprint: v.pipe(
          v.string(),
          v.description('The SHA-1 fingerprint of the certificate.'),
        ),
        sha1Fingerprint: v.string(),
      }),
    )
    .output(SslCertificateDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSslcertificatesSha1FingerprintDownload: t.procedure
    .input(
      v.object({
        sha1_fingerprint: v.pipe(
          v.string(),
          v.description('The SHA-1 fingerprint of the certificate.'),
        ),
        file_format: SslCertificateFileFormatSchema,
        password: v.pipe(
          v.string(),
          v.description('The password used to protect the certificate file.<br />'),
        ),
        sha1Fingerprint: v.string(),
      }),
    )
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

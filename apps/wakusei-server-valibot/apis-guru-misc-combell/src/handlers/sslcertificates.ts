import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  SslCertificateDetailSchema,
  SslCertificateFileFormatSchema,
  SslCertificateSchema,
} from '../components'

export const getSslcertificates = os
  .route({
    method: 'GET',
    path: '/sslcertificates',
    tags: ['SSL certificates'],
    summary: 'Overview of SSL certificates',
    successDescription: 'Success',
  })
  .input(
    v.object({
      skip: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('The number of items to skip in the resultset.'),
        ),
      ),
      take: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description(
            'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          ),
        ),
      ),
    }),
  )
  .output(v.array(SslCertificateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSslcertificatesSha1Fingerprint = os
  .route({
    method: 'GET',
    path: '/sslcertificates/{sha1Fingerprint}',
    tags: ['SSL certificates'],
    summary: 'Detail of a SSL certificate',
    successDescription: 'Success',
  })
  .input(
    v.object({
      sha1Fingerprint: v.string(),
      sha1_fingerprint: v.pipe(
        v.string(),
        v.description('The SHA-1 fingerprint of the certificate.'),
      ),
    }),
  )
  .output(SslCertificateDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSslcertificatesSha1FingerprintDownload = os
  .route({
    method: 'GET',
    path: '/sslcertificates/{sha1Fingerprint}/download',
    tags: ['SSL certificates'],
    summary: 'Download a SSL certificate',
    description:
      'Returns the certifcate as binary data with the content-type and the filename information in the response headers.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      sha1Fingerprint: v.string(),
      sha1_fingerprint: v.pipe(
        v.string(),
        v.description('The SHA-1 fingerprint of the certificate.'),
      ),
      file_format: SslCertificateFileFormatSchema,
      password: v.pipe(
        v.string(),
        v.description('The password used to protect the certificate file.<br />'),
      ),
    }),
  )
  .output(v.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

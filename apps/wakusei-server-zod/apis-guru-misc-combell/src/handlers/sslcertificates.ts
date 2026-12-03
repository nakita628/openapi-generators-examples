import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'The number of items to skip in the resultset.' })
        .exactOptional(),
      take: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        })
        .exactOptional(),
    }),
  )
  .output(z.array(SslCertificateSchema))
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
    z.object({
      sha1Fingerprint: z.string(),
      sha1_fingerprint: z
        .string()
        .meta({ description: 'The SHA-1 fingerprint of the certificate.' }),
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
    z.object({
      sha1Fingerprint: z.string(),
      sha1_fingerprint: z
        .string()
        .meta({ description: 'The SHA-1 fingerprint of the certificate.' }),
      file_format: SslCertificateFileFormatSchema,
      password: z
        .string()
        .meta({ description: 'The password used to protect the certificate file.<br />' }),
    }),
  )
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

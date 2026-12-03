import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The number of items to skip in the resultset.'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
    }),
  )
  .output(type(SslCertificateSchema).array())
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
    type({
      sha1Fingerprint: type('string'),
      sha1_fingerprint: type('string').describe('The SHA-1 fingerprint of the certificate.'),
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
    type({
      sha1Fingerprint: type('string'),
      sha1_fingerprint: type('string').describe('The SHA-1 fingerprint of the certificate.'),
      file_format: SslCertificateFileFormatSchema,
      password: type('string').describe('The password used to protect the certificate file.<br />'),
    }),
  )
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateSslCertificateRequestSchema,
  SslCertificateRequestDetailSchema,
  SslCertificateRequestSchema,
} from '../components'

export const getSslcertificaterequests = os
  .route({
    method: 'GET',
    path: '/sslcertificaterequests',
    tags: ['SSL certificate requests'],
    summary: 'Overview of SSL certificate requests',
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
  .output(v.array(SslCertificateRequestSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSslcertificaterequests = os
  .route({
    method: 'POST',
    path: '/sslcertificaterequests',
    tags: ['SSL certificate requests'],
    summary: 'Add a SSL certificate request',
    description:
      'Executing this method causes the purchase of a paying product.<br />\r\nLog on to our website to see your current (renewal) prices or contact our Sales department.<br />\r\nPlease note that promotional pricing does not apply for purchases made through our API.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(CreateSslCertificateRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSslcertificaterequestsId = os
  .route({
    method: 'GET',
    path: '/sslcertificaterequests/{id}',
    tags: ['SSL certificate requests'],
    summary: 'Detail of a SSL certificate request',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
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
        v.description('The id of the certificate request.'),
      ),
    }),
  )
  .output(SslCertificateRequestDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSslcertificaterequestsId = os
  .route({
    method: 'PUT',
    path: '/sslcertificaterequests/{id}',
    tags: ['SSL certificate requests'],
    summary: 'Verify the SSL certificate request domain validations',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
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
        v.description('The id of the certificate request.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

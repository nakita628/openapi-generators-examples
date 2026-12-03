import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CertificateDataSchema,
  CertificateGenerationRequestSchema,
  CertificateKeyPairRequestSchema,
  CertificateKeyPairSchema,
  KeyTypeEnumSchema,
  PaginatedCertificateKeyPairListSchema,
  UsedBySchema,
} from '../components'

export const getCryptoCertificatekeypairs = os
  .route({
    method: 'GET',
    path: '/crypto/certificatekeypairs/',
    tags: ['crypto'],
    description: 'CertificateKeyPair Viewset',
  })
  .input(
    type({
      'has_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'key_type?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(KeyTypeEnumSchema).array(),
        )
        .describe(
          "Filter by key algorithm type (RSA, EC, DSA, etc). Can be specified multiple times (e.g. '?key_type=rsa&key_type=ec')",
        ),
      'managed?': type('string'),
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedCertificateKeyPairListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCryptoCertificatekeypairs = os
  .route({
    method: 'POST',
    path: '/crypto/certificatekeypairs/',
    tags: ['crypto'],
    description: 'CertificateKeyPair Viewset',
    successStatus: 201,
  })
  .input(CertificateKeyPairRequestSchema)
  .output(CertificateKeyPairSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCryptoCertificatekeypairsKpUuid = os
  .route({
    method: 'GET',
    path: '/crypto/certificatekeypairs/{kp_uuid}/',
    tags: ['crypto'],
    description: 'CertificateKeyPair Viewset',
  })
  .input(type({ kp_uuid: type('string.uuid') }))
  .output(CertificateKeyPairSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCryptoCertificatekeypairsKpUuid = os
  .route({
    method: 'PUT',
    path: '/crypto/certificatekeypairs/{kp_uuid}/',
    tags: ['crypto'],
    description: 'CertificateKeyPair Viewset',
  })
  .input(
    type({
      kp_uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      certificate_data: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('PEM-encoded Certificate data'),
      'key_data?': type('string').describe(
        'Optional Private Key. If this is set, you can use this keypair for encryption.',
      ),
    }),
  )
  .output(CertificateKeyPairSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCryptoCertificatekeypairsKpUuid = os
  .route({
    method: 'DELETE',
    path: '/crypto/certificatekeypairs/{kp_uuid}/',
    tags: ['crypto'],
    description: 'CertificateKeyPair Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ kp_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCryptoCertificatekeypairsKpUuid = os
  .route({
    method: 'PATCH',
    path: '/crypto/certificatekeypairs/{kp_uuid}/',
    tags: ['crypto'],
    description: 'CertificateKeyPair Viewset',
  })
  .input(
    type({
      kp_uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'certificate_data?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('PEM-encoded Certificate data'),
      'key_data?': type('string').describe(
        'Optional Private Key. If this is set, you can use this keypair for encryption.',
      ),
    }),
  )
  .output(CertificateKeyPairSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCryptoCertificatekeypairsKpUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/crypto/certificatekeypairs/{kp_uuid}/used_by/',
    tags: ['crypto'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ kp_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCryptoCertificatekeypairsKpUuidViewCertificate = os
  .route({
    method: 'GET',
    path: '/crypto/certificatekeypairs/{kp_uuid}/view_certificate/',
    tags: ['crypto'],
    description: 'Return certificate-key pairs certificate and log access',
  })
  .input(
    type({
      kp_uuid: type('string.uuid'),
      'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(CertificateDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCryptoCertificatekeypairsKpUuidViewPrivateKey = os
  .route({
    method: 'GET',
    path: '/crypto/certificatekeypairs/{kp_uuid}/view_private_key/',
    tags: ['crypto'],
    description: 'Return certificate-key pairs private key and log access',
  })
  .input(
    type({
      kp_uuid: type('string.uuid'),
      'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(CertificateDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCryptoCertificatekeypairsGenerate = os
  .route({
    method: 'POST',
    path: '/crypto/certificatekeypairs/generate/',
    tags: ['crypto'],
    description: 'Generate a new, self-signed certificate-key pair',
  })
  .input(CertificateGenerationRequestSchema)
  .output(CertificateKeyPairSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

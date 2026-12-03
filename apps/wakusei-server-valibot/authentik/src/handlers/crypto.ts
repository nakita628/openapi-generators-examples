import { os } from '@orpc/server'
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

export const getCryptoCertificatekeypairs = os
  .route({
    method: 'GET',
    path: '/crypto/certificatekeypairs/',
    tags: ['crypto'],
    description: 'CertificateKeyPair Viewset',
  })
  .input(
    v.object({
      has_key: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      key_type: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(KeyTypeEnumSchema),
          ),
          v.description(
            "Filter by key algorithm type (RSA, EC, DSA, etc). Can be specified multiple times (e.g. '?key_type=rsa&key_type=ec')",
          ),
        ),
      ),
      managed: v.optional(v.string()),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCryptoCertificatekeypairsKpUuid = os
  .route({
    method: 'PUT',
    path: '/crypto/certificatekeypairs/{kp_uuid}/',
    tags: ['crypto'],
    description: 'CertificateKeyPair Viewset',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCryptoCertificatekeypairsKpUuid = os
  .route({
    method: 'PATCH',
    path: '/crypto/certificatekeypairs/{kp_uuid}/',
    tags: ['crypto'],
    description: 'CertificateKeyPair Viewset',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCryptoCertificatekeypairsKpUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/crypto/certificatekeypairs/{kp_uuid}/used_by/',
    tags: ['crypto'],
    description: 'Get a list of all objects that use this object',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCryptoCertificatekeypairsKpUuidViewCertificate = os
  .route({
    method: 'GET',
    path: '/crypto/certificatekeypairs/{kp_uuid}/view_certificate/',
    tags: ['crypto'],
    description: 'Return certificate-key pairs certificate and log access',
  })
  .input(
    v.object({
      kp_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      download: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
    v.object({
      kp_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      download: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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

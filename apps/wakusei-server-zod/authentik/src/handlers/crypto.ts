import { os } from '@orpc/server'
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

export const getCryptoCertificatekeypairs = os
  .route({
    method: 'GET',
    path: '/crypto/certificatekeypairs/',
    tags: ['crypto'],
    description: 'CertificateKeyPair Viewset',
  })
  .input(
    z.object({
      has_key: z.stringbool().exactOptional(),
      key_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(KeyTypeEnumSchema),
        )
        .meta({
          description:
            "Filter by key algorithm type (RSA, EC, DSA, etc). Can be specified multiple times (e.g. '?key_type=rsa&key_type=ec')",
        })
        .exactOptional(),
      managed: z.string().exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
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
  .input(z.object({ kp_uuid: z.uuid() }))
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
  .input(z.object({ kp_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCryptoCertificatekeypairsKpUuid = os
  .route({
    method: 'PATCH',
    path: '/crypto/certificatekeypairs/{kp_uuid}/',
    tags: ['crypto'],
    description: 'CertificateKeyPair Viewset',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCryptoCertificatekeypairsKpUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/crypto/certificatekeypairs/{kp_uuid}/used_by/',
    tags: ['crypto'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ kp_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCryptoCertificatekeypairsKpUuidViewCertificate = os
  .route({
    method: 'GET',
    path: '/crypto/certificatekeypairs/{kp_uuid}/view_certificate/',
    tags: ['crypto'],
    description: 'Return certificate-key pairs certificate and log access',
  })
  .input(z.object({ kp_uuid: z.uuid(), download: z.stringbool().exactOptional() }))
  .output(CertificateDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCryptoCertificatekeypairsKpUuidViewPrivateKey = os
  .route({
    method: 'GET',
    path: '/crypto/certificatekeypairs/{kp_uuid}/view_private_key/',
    tags: ['crypto'],
    description: 'Return certificate-key pairs private key and log access',
  })
  .input(z.object({ kp_uuid: z.uuid(), download: z.stringbool().exactOptional() }))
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

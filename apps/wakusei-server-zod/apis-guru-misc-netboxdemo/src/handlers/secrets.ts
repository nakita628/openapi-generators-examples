import { os } from '@orpc/server'
import * as z from 'zod'
import { SecretRoleSchema, SecretSchema, WritableSecretSchema } from '../components'

export const getSecretsGenerateRsaKeyPair = os
  .route({
    method: 'GET',
    path: '/secrets/generate-rsa-key-pair/',
    tags: ['secrets'],
    summary:
      'This endpoint can be used to generate a new RSA key pair. The keys are returned in PEM format.',
    description:
      '{\n        "public_key": "<public key>",\n        "private_key": "<private key>"\n    }',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecretsGetSessionKey = os
  .route({
    method: 'POST',
    path: '/secrets/get-session-key/',
    tags: ['secrets'],
    description:
      'Retrieve a temporary session key to use for encrypting and decrypting secrets via the API. The user\'s private RSA\nkey is POSTed with the name `private_key`. An example:\n\n    curl -v -X POST -H "Authorization: Token <token>" -H "Accept: application/json; indent=4" \\\n    --data-urlencode "private_key@<filename>" https://netbox/api/secrets/get-session-key/\n\nThis request will yield a base64-encoded session key to be included in an `X-Session-Key` header in future requests:\n\n    {\n        "session_key": "+8t4SI6XikgVmB5+/urhozx9O5qCQANyOk1MNe6taRf="\n    }\n\nThis endpoint accepts one optional parameter: `preserve_key`. If True and a session key exists, the existing session\nkey will be returned instead of a new one.',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecretsSecretRoles = os
  .route({
    method: 'GET',
    path: '/secrets/secret-roles/',
    tags: ['secrets'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      q: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      slug__n: z.string().exactOptional(),
      slug__ic: z.string().exactOptional(),
      slug__nic: z.string().exactOptional(),
      slug__iew: z.string().exactOptional(),
      slug__niew: z.string().exactOptional(),
      slug__isw: z.string().exactOptional(),
      slug__nisw: z.string().exactOptional(),
      slug__ie: z.string().exactOptional(),
      slug__nie: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(SecretRoleSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecretsSecretRoles = os
  .route({ method: 'POST', path: '/secrets/secret-roles/', tags: ['secrets'], successStatus: 201 })
  .input(SecretRoleSchema)
  .output(SecretRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecretsSecretRolesId = os
  .route({
    method: 'GET',
    path: '/secrets/secret-roles/{id}/',
    tags: ['secrets'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(SecretRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecretsSecretRolesId = os
  .route({ method: 'PUT', path: '/secrets/secret-roles/{id}/', tags: ['secrets'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      description: z.string().max(200).exactOptional(),
      name: z.string().min(1).max(50),
      secret_count: z.int().meta({ readOnly: true }).exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(50),
    }),
  )
  .output(SecretRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecretsSecretRolesId = os
  .route({
    method: 'DELETE',
    path: '/secrets/secret-roles/{id}/',
    tags: ['secrets'],
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecretsSecretRolesId = os
  .route({ method: 'PATCH', path: '/secrets/secret-roles/{id}/', tags: ['secrets'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      description: z.string().max(200).exactOptional(),
      name: z.string().min(1).max(50),
      secret_count: z.int().meta({ readOnly: true }).exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(50),
    }),
  )
  .output(SecretRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecretsSecrets = os
  .route({ method: 'GET', path: '/secrets/secrets/', tags: ['secrets'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      created: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      q: z.string().exactOptional(),
      role_id: z.string().exactOptional(),
      role: z.string().exactOptional(),
      device_id: z.string().exactOptional(),
      device: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      role_id__n: z.string().exactOptional(),
      role__n: z.string().exactOptional(),
      device_id__n: z.string().exactOptional(),
      device__n: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(SecretSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecretsSecrets = os
  .route({ method: 'POST', path: '/secrets/secrets/', tags: ['secrets'], successStatus: 201 })
  .input(WritableSecretSchema)
  .output(SecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecretsSecretsId = os
  .route({ method: 'GET', path: '/secrets/secrets/{id}/', tags: ['secrets'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(SecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecretsSecretsId = os
  .route({ method: 'PUT', path: '/secrets/secrets/{id}/', tags: ['secrets'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      device: z.int(),
      hash: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      name: z.string().max(100).exactOptional(),
      plaintext: z.string().min(1),
      role: z.int(),
      tags: z.array(z.string().min(1)).exactOptional(),
    }),
  )
  .output(SecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecretsSecretsId = os
  .route({
    method: 'DELETE',
    path: '/secrets/secrets/{id}/',
    tags: ['secrets'],
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecretsSecretsId = os
  .route({ method: 'PATCH', path: '/secrets/secrets/{id}/', tags: ['secrets'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      device: z.int(),
      hash: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      name: z.string().max(100).exactOptional(),
      plaintext: z.string().min(1),
      role: z.int(),
      tags: z.array(z.string().min(1)).exactOptional(),
    }),
  )
  .output(SecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

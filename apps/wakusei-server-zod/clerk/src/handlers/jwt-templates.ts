import { os } from '@orpc/server'
import * as z from 'zod'
import { DeletedObjectSchema, JWTTemplateSchema } from '../components'

export const getJwtTemplates = os
  .route({
    method: 'GET',
    path: '/jwt_templates',
    tags: ['JWT Templates'],
    summary: 'List all templates',
    successDescription: 'List of JWT templates',
  })
  .input(
    z.object({
      paginated: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(z.array(JWTTemplateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJwtTemplates = os
  .route({
    method: 'POST',
    path: '/jwt_templates',
    tags: ['JWT Templates'],
    summary: 'Create a JWT template',
    description: 'Create a new JWT template',
    successDescription: 'Success',
  })
  .input(
    z.object({
      name: z.string().meta({ description: 'JWT template name' }),
      claims: z.object({}).meta({ description: 'JWT template claims in JSON format' }),
      lifetime: z
        .int()
        .min(30)
        .max(315360000)
        .nullable()
        .meta({ description: 'JWT lifetime' })
        .exactOptional(),
      allowed_clock_skew: z
        .int()
        .min(0)
        .max(300)
        .nullable()
        .meta({ description: 'JWT allowed clock skew' })
        .exactOptional(),
      custom_signing_key: z
        .boolean()
        .meta({
          description: 'Whether a custom signing key/algorithm is also provided for this template',
        })
        .exactOptional(),
      signing_algorithm: z
        .string()
        .nullable()
        .meta({
          description:
            'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        })
        .exactOptional(),
      signing_key: z
        .string()
        .nullable()
        .meta({
          description:
            'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        })
        .exactOptional(),
    }),
  )
  .output(JWTTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJwtTemplatesTemplateId = os
  .route({
    method: 'GET',
    path: '/jwt_templates/{template_id}',
    tags: ['JWT Templates'],
    summary: 'Retrieve a template',
    description: 'Retrieve the details of a given JWT template',
    successDescription: 'Success',
  })
  .input(z.object({ template_id: z.string() }))
  .output(JWTTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteJwtTemplatesTemplateId = os
  .route({
    method: 'DELETE',
    path: '/jwt_templates/{template_id}',
    tags: ['JWT Templates'],
    summary: 'Delete a Template',
    successDescription: 'Deleted Object',
  })
  .input(z.object({ template_id: z.string() }))
  .output(DeletedObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchJwtTemplatesTemplateId = os
  .route({
    method: 'PATCH',
    path: '/jwt_templates/{template_id}',
    tags: ['JWT Templates'],
    summary: 'Update a JWT template',
    description: 'Updates an existing JWT template',
    successDescription: 'Success',
  })
  .input(
    z.object({
      template_id: z.string(),
      name: z.string().meta({ description: 'JWT template name' }),
      claims: z.object({}).meta({ description: 'JWT template claims in JSON format' }),
      lifetime: z
        .int()
        .min(30)
        .max(315360000)
        .nullable()
        .meta({ description: 'JWT lifetime' })
        .exactOptional(),
      allowed_clock_skew: z
        .int()
        .min(0)
        .max(300)
        .nullable()
        .meta({ description: 'JWT allowed clock skew' })
        .exactOptional(),
      custom_signing_key: z
        .boolean()
        .meta({
          description: 'Whether a custom signing key/algorithm is also provided for this template',
        })
        .exactOptional(),
      signing_algorithm: z
        .string()
        .nullable()
        .meta({
          description:
            'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        })
        .exactOptional(),
      signing_key: z
        .string()
        .nullable()
        .meta({
          description:
            'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        })
        .exactOptional(),
    }),
  )
  .output(JWTTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

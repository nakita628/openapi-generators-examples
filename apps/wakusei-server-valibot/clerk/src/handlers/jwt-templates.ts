import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      paginated: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(v.array(JWTTemplateSchema))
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
    v.object({
      name: v.pipe(v.string(), v.description('JWT template name')),
      claims: v.pipe(v.object({}), v.description('JWT template claims in JSON format')),
      lifetime: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(315360000))),
          v.description('JWT lifetime'),
        ),
      ),
      allowed_clock_skew: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(300))),
          v.description('JWT allowed clock skew'),
        ),
      ),
      custom_signing_key: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether a custom signing key/algorithm is also provided for this template',
          ),
        ),
      ),
      signing_algorithm: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
          ),
        ),
      ),
      signing_key: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
          ),
        ),
      ),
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
  .input(v.object({ template_id: v.string() }))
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
  .input(v.object({ template_id: v.string() }))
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
    v.object({
      template_id: v.string(),
      name: v.pipe(v.string(), v.description('JWT template name')),
      claims: v.pipe(v.object({}), v.description('JWT template claims in JSON format')),
      lifetime: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(315360000))),
          v.description('JWT lifetime'),
        ),
      ),
      allowed_clock_skew: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(300))),
          v.description('JWT allowed clock skew'),
        ),
      ),
      custom_signing_key: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether a custom signing key/algorithm is also provided for this template',
          ),
        ),
      ),
      signing_algorithm: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
          ),
        ),
      ),
      signing_key: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
          ),
        ),
      ),
    }),
  )
  .output(JWTTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

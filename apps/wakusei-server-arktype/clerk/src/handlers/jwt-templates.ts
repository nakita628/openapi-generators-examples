import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'paginated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(type(JWTTemplateSchema).array())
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
    type({
      name: type('string').describe('JWT template name'),
      claims: type({}).describe('JWT template claims in JSON format'),
      'lifetime?': type('number.integer >= 30 & number.integer <= 315360000 | null').describe(
        'JWT lifetime',
      ),
      'allowed_clock_skew?': type('number.integer >= 0 & number.integer <= 300 | null').describe(
        'JWT allowed clock skew',
      ),
      'custom_signing_key?': type('boolean').describe(
        'Whether a custom signing key/algorithm is also provided for this template',
      ),
      'signing_algorithm?': type('string | null').describe(
        'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
      ),
      'signing_key?': type('string | null').describe(
        'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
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
  .input(type({ template_id: type('string') }))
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
  .input(type({ template_id: type('string') }))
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
    type({
      template_id: type('string'),
      name: type('string').describe('JWT template name'),
      claims: type({}).describe('JWT template claims in JSON format'),
      'lifetime?': type('number.integer >= 30 & number.integer <= 315360000 | null').describe(
        'JWT lifetime',
      ),
      'allowed_clock_skew?': type('number.integer >= 0 & number.integer <= 300 | null').describe(
        'JWT allowed clock skew',
      ),
      'custom_signing_key?': type('boolean').describe(
        'Whether a custom signing key/algorithm is also provided for this template',
      ),
      'signing_algorithm?': type('string | null').describe(
        'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
      ),
      'signing_key?': type('string | null').describe(
        'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
      ),
    }),
  )
  .output(JWTTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

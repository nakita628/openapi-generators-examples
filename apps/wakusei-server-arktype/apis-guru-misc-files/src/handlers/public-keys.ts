import { os } from '@orpc/server'
import { type } from 'arktype'
import { PublicKeyEntitySchema } from '../components'

export const getPublicKeys = os
  .route({
    method: 'GET',
    path: '/public_keys',
    tags: ['public_keys'],
    summary: 'List Public Keys',
    description: 'List Public Keys',
    successDescription: 'A list of PublicKeys objects.',
  })
  .input(
    type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(PublicKeyEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicKeys = os
  .route({
    method: 'POST',
    path: '/public_keys',
    tags: ['public_keys'],
    summary: 'Create Public Key',
    description: 'Create Public Key',
    successStatus: 201,
    successDescription: 'The PublicKeys object.',
  })
  .output(PublicKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicKeysId = os
  .route({
    method: 'GET',
    path: '/public_keys/{id}',
    tags: ['public_keys'],
    summary: 'Show Public Key',
    description: 'Show Public Key',
    successDescription: 'The PublicKeys object.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(PublicKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePublicKeysId = os
  .route({
    method: 'DELETE',
    path: '/public_keys/{id}',
    tags: ['public_keys'],
    summary: 'Delete Public Key',
    description: 'Delete Public Key',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPublicKeysId = os
  .route({
    method: 'PATCH',
    path: '/public_keys/{id}',
    tags: ['public_keys'],
    summary: 'Update Public Key',
    description: 'Update Public Key',
    successDescription: 'The PublicKeys object.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(PublicKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

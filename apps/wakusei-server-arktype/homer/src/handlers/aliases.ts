import { os } from '@orpc/server'
import { type } from 'arktype'
import { AliasListResponseSchema, AliasStructSchema, IdResponseSchema } from '../components'

export const getAliases = os
  .route({
    method: 'GET',
    path: '/aliases',
    tags: ['Aliases'],
    summary: 'List aliases',
    successDescription: 'Aliases',
  })
  .input(
    type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': type('string'),
      'sort?': type('string'),
      'filter[alias]?': type('string'),
      'filter[ip]?': type('string'),
      'filter[capture_id]?': type('string'),
    }),
  )
  .output(AliasListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAliases = os
  .route({
    method: 'POST',
    path: '/aliases',
    tags: ['Aliases'],
    summary: 'Create alias (admin)',
    successStatus: 201,
  })
  .input(AliasStructSchema)
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAliasesAliasId = os
  .route({
    method: 'PUT',
    path: '/aliases/{aliasId}',
    tags: ['Aliases'],
    summary: 'Update alias (admin)',
    successDescription: 'Updated',
  })
  .input(
    type({
      aliasId: type('string'),
      'id?': type('number.integer'),
      'guid?': type('string'),
      'alias?': type('string'),
      'ip?': type('string'),
      'port?': type('number.integer'),
      'mask?': type('number.integer'),
      'capture_id?': type('string'),
      'status?': type('boolean'),
      'custom_image?': type('string').describe(
        'Optional image URL shown with this alias in the UI / enriched rows',
      ),
      'tag1?': type('string').describe('Free-form tag (e.g. device type)'),
      'tag2?': type('string').describe('Free-form tag (e.g. OS)'),
      'tag3?': type('string'),
      'tag4?': type('string'),
    }),
  )
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAliasesAliasId = os
  .route({
    method: 'DELETE',
    path: '/aliases/{aliasId}',
    tags: ['Aliases'],
    summary: 'Delete alias (admin)',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(type({ aliasId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

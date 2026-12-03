import { os } from '@orpc/server'
import { type } from 'arktype'
import { AliasListResponseSchema, AliasStructSchema, IdResponseSchema } from '../components'

export const getIpaliases = os
  .route({
    method: 'GET',
    path: '/ipaliases',
    tags: ['Aliases'],
    summary: 'List IP aliases',
    successDescription: 'List of IP aliases',
  })
  .input(
    type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'filter[alias]?': type('string'),
      'filter[ip]?': type('string'),
      'filter[capture_id]?': type('string'),
    }),
  )
  .output(AliasListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpaliases = os
  .route({
    method: 'POST',
    path: '/ipaliases',
    tags: ['Aliases'],
    summary: 'Create IP alias (admin)',
    successStatus: 201,
  })
  .input(AliasStructSchema)
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpaliasesAliasId = os
  .route({
    method: 'PUT',
    path: '/ipaliases/{aliasId}',
    tags: ['Aliases'],
    summary: 'Update IP alias (admin)',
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

export const deleteIpaliasesAliasId = os
  .route({
    method: 'DELETE',
    path: '/ipaliases/{aliasId}',
    tags: ['Aliases'],
    summary: 'Delete IP alias (admin)',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(type({ aliasId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

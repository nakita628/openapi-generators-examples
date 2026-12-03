import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaginationMetaSchema, ShortCodeSchema } from '../components'

export const getShortCodes = os
  .route({
    method: 'GET',
    path: '/short_codes',
    tags: ['Short Codes'],
    summary: 'List short codes',
    successDescription: 'Successful response with a list of short codes.',
  })
  .input(
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'filter[messaging_profile_id]?': type('string'),
    }),
  )
  .output(type({ 'data?': type(ShortCodeSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShortCodesId = os
  .route({
    method: 'GET',
    path: '/short_codes/{id}',
    tags: ['Short Codes'],
    summary: 'Retrieve a short code',
    successDescription: 'Successful response with details about a short code.',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': ShortCodeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchShortCodesId = os
  .route({
    method: 'PATCH',
    path: '/short_codes/{id}',
    tags: ['Short Codes'],
    summary: 'Update short code',
    description:
      'Update the settings for a specific short code. To unbind a short code from a profile, set the `messaging_profile_id` to `null` or an empty string.',
    successDescription: 'Successful response with details about a short code.',
  })
  .input(
    type({
      id: type('string.uuid'),
      messaging_profile_id: type('string').describe('Unique identifier for a messaging profile.'),
    }),
  )
  .output(type({ 'data?': ShortCodeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
import { MetadataSchema, PortoutCommentSchema, PortoutDetailsSchema } from '../components'

export const getPortouts = os
  .route({
    method: 'GET',
    path: '/portouts',
    tags: ['Number Portout'],
    summary: 'Retrieve a list of portout requests',
    description: 'Returns the portout requests according to filters',
    successDescription: 'Portout Response',
  })
  .input(
    type({
      'filter[carrier_name]?': type('string'),
      'filter[spid]?': type('string'),
      'filter[status]?': type(
        "'pending' | 'authorized' | 'ported' | 'rejected' | 'rejected-pending' | 'canceled'",
      ),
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
    }),
  )
  .output(type({ 'data?': type(PortoutDetailsSchema).array(), 'meta?': MetadataSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortoutsId = os
  .route({
    method: 'GET',
    path: '/portouts/{id}',
    tags: ['Number Portout'],
    summary: 'Retrieve a portout request',
    description: 'Returns the portout request based on the ID provided',
    successDescription: 'Portout Response',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': PortoutDetailsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortoutsIdComments = os
  .route({
    method: 'GET',
    path: '/portouts/{id}/comments',
    tags: ['Number Portout'],
    summary: 'List all comments for a portout request',
    description: 'Returns a list of comments for a portout request.',
    successDescription: 'Portout Comments',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': type(PortoutCommentSchema).array(), 'meta?': MetadataSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortoutsIdComments = os
  .route({
    method: 'POST',
    path: '/portouts/{id}/comments',
    tags: ['Number Portout'],
    summary: 'Create a comment on a portout request',
    description: 'Creates a comment on a portout request.',
    successStatus: 201,
    successDescription: 'Portout Comment Response',
  })
  .input(
    type({
      id: type('string.uuid'),
      'body?': type('string').describe('Comment to post on this portout request'),
    }),
  )
  .output(type({ 'data?': PortoutCommentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPortoutsIdStatus = os
  .route({
    method: 'PATCH',
    path: '/portouts/{id}/{status}',
    tags: ['Number Portout'],
    summary: 'Update Status',
    description: 'Authorize or reject portout request',
    successDescription: 'Portout Response',
  })
  .input(type({ id: type('string.uuid'), status: type("'authorized' | 'rejected'") }))
  .output(type({ 'data?': PortoutDetailsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateSegmentOptionsSchema,
  CreateSegmentResponseSuccessSchema,
  GetSegmentResponseSuccessSchema,
  ListContactsResponseSuccessSchema,
  ListSegmentsResponseSuccessSchema,
  RemoveSegmentResponseSuccessSchema,
  UpdateSegmentResponseSuccessSchema,
} from '../components'

export const getSegments = os
  .route({
    method: 'GET',
    path: '/segments',
    tags: ['Segments'],
    summary: 'Retrieve a list of segments',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'before?': type('string'),
    }),
  )
  .output(ListSegmentsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSegments = os
  .route({
    method: 'POST',
    path: '/segments',
    tags: ['Segments'],
    summary: 'Create a new segment',
    successStatus: 201,
  })
  .input(CreateSegmentOptionsSchema)
  .output(CreateSegmentResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSegmentsId = os
  .route({
    method: 'GET',
    path: '/segments/{id}',
    tags: ['Segments'],
    summary: 'Retrieve a single segment',
  })
  .input(type({ id: type('string') }))
  .output(GetSegmentResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSegmentsId = os
  .route({
    method: 'DELETE',
    path: '/segments/{id}',
    tags: ['Segments'],
    summary: 'Remove an existing segment',
  })
  .input(type({ id: type('string') }))
  .output(RemoveSegmentResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSegmentsId = os
  .route({
    method: 'PATCH',
    path: '/segments/{id}',
    tags: ['Segments'],
    summary: 'Update an existing segment',
  })
  .input(type({ id: type('string'), name: type('string').describe('The name of the segment.') }))
  .output(UpdateSegmentResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSegmentsIdContacts = os
  .route({
    method: 'GET',
    path: '/segments/{id}/contacts',
    tags: ['Segments'],
    summary: 'Retrieve a list of contacts in a segment',
  })
  .input(
    type({
      id: type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'before?': type('string'),
    }),
  )
  .output(ListContactsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

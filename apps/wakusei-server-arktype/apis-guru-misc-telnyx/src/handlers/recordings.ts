import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaginationMetaSchema, RecordingSchema } from '../components'

export const getRecordings = os
  .route({
    method: 'GET',
    path: '/recordings',
    tags: ['Recordings Commands'],
    summary: 'List recordings',
    description: 'Lists recordings for the authenticated user',
    successDescription: 'Successful response with a list of recordings.',
  })
  .input(
    type({
      'filter[conference_id]?': type('string'),
      'filter[created_at][gte]?': type('string'),
      'filter[created_at][lte]?': type('string'),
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
  .output(type({ 'data?': type(RecordingSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecordingsId = os
  .route({
    method: 'GET',
    path: '/recordings/{id}',
    tags: ['Recordings Commands'],
    summary: 'Retrieve a recording',
    description: "Retrieve a recording from the authenticated user's recordings",
    successDescription: 'Successful response with details about a recording.',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': RecordingSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
